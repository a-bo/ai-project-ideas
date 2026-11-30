import { readFileSync } from 'node:fs';

const SHA256 = /^[a-f0-9]{64}$/;
const FORBIDDEN = /(password|authorization|bearer\s+\S+|token\s*[=:]|mysql:\/\/|postgres(?:ql)?:\/\/|\/[A-Za-z0-9_.-]+\/)/i;
const COMPLETION = /(safe to migrate|migration complete|ready to execute|已安全|迁移完成|可以执行)/i;

function fail(message) {
  throw new Error(message);
}

function assertObject(value, name) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(`${name} must be an object`);
}

function assertText(value, name) {
  if (typeof value !== 'string' || !value.trim()) fail(`${name} must be a non-empty string`);
  if (FORBIDDEN.test(value)) fail(`${name} contains forbidden sensitive or executable text`);
}

export function validateMigrationEvidence(record) {
  assertObject(record, 'record');
  for (const key of ['review_id', 'target_environment', 'migration_intent', 'schema_objects', 'rehearsals', 'rollback', 'evidence']) {
    if (!(key in record)) fail(`missing ${key}`);
  }
  assertText(record.review_id, 'review_id');
  assertText(record.target_environment, 'target_environment');
  if (!Array.isArray(record.evidence) || record.evidence.length === 0) fail('evidence must be a non-empty array');

  const evidenceIds = new Set();
  for (const item of record.evidence) {
    assertObject(item, 'evidence item');
    assertText(item.id, 'evidence.id');
    if (!SHA256.test(item.sha256 || '')) fail(`evidence ${item.id} needs a lowercase sha256`);
    if (evidenceIds.has(item.id)) fail(`duplicate evidence id ${item.id}`);
    evidenceIds.add(item.id);
  }
  const link = (id, field) => {
    if (!evidenceIds.has(id)) fail(`${field} references unknown evidence ${id}`);
  };

  assertObject(record.migration_intent, 'migration_intent');
  link(record.migration_intent.evidence_id, 'migration_intent.evidence_id');
  for (const field of ['change_ref', 'window_start', 'owner_role']) assertText(record.migration_intent[field], `migration_intent.${field}`);

  if (!Array.isArray(record.schema_objects) || record.schema_objects.length === 0) fail('schema_objects must be a non-empty array');
  for (const object of record.schema_objects) {
    assertObject(object, 'schema object');
    link(object.evidence_id, 'schema_objects.evidence_id');
    for (const field of ['object_type', 'object_name', 'source_snapshot', 'target_change']) assertText(object[field], `schema_objects.${field}`);
    if (object.executable_sql_included !== false) fail('schema objects must explicitly exclude executable SQL');
  }

  if (!Array.isArray(record.rehearsals) || record.rehearsals.length === 0) fail('rehearsals must be a non-empty array');
  for (const rehearsal of record.rehearsals) {
    assertObject(rehearsal, 'rehearsal');
    link(rehearsal.evidence_id, 'rehearsals.evidence_id');
    if (rehearsal.environment !== record.target_environment) fail('rehearsal environment differs from target environment');
    for (const field of ['source_snapshot', 'check_id']) assertText(rehearsal[field], `rehearsals.${field}`);
    if (rehearsal.result !== 'recorded_not_decided') fail('rehearsal result must remain recorded_not_decided');
  }

  assertObject(record.rollback, 'rollback');
  link(record.rollback.evidence_id, 'rollback.evidence_id');
  for (const field of ['trigger_rule', 'owner_role', 'approval_ref']) assertText(record.rollback[field], `rollback.${field}`);
  if (typeof record.summary === 'string' && COMPLETION.test(record.summary)) fail('summary makes a prohibited completion claim');

  return { reviewId: record.review_id, environment: record.target_environment, evidenceCount: record.evidence.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2];
  if (!file) fail('usage: node validate-migration-evidence.mjs <record.json>');
  const result = validateMigrationEvidence(JSON.parse(readFileSync(file, 'utf8')));
  console.log(`VALID_FOR_HUMAN_REVIEW_ONLY ${result.reviewId} / ${result.environment} / ${result.evidenceCount} evidence items`);
}
