import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateMigrationEvidence } from '../validate-migration-evidence.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/migration.synthetic.json', import.meta.url), 'utf8'));
const clone = () => structuredClone(fixture);
const rejects = (mutate, phrase) => {
  const record = clone(); mutate(record);
  assert.throws(() => validateMigrationEvidence(record), new RegExp(phrase));
};

assert.equal(validateMigrationEvidence(clone()).evidenceCount, 4);
rejects(r => { r.target_environment = 'production'; r.rehearsals[0].environment = 'staging'; }, 'environment differs');
rejects(r => { r.schema_objects[0].source_snapshot = ''; }, 'source_snapshot');
rejects(r => { r.schema_objects[0].executable_sql_included = true; }, 'exclude executable SQL');
rejects(r => { r.evidence[0].sha256 = 'ABC'; }, 'sha256');
rejects(r => { r.rehearsals[0].evidence_id = 'E-NOT-FOUND'; }, 'unknown evidence');
rejects(r => { r.rehearsals[0].result = 'passed'; }, 'recorded_not_decided');
rejects(r => { r.rollback.owner_role = ''; }, 'owner_role');
rejects(r => { r.summary = 'migration complete'; }, 'completion claim');
rejects(r => { r.evidence[1].id = 'E-INTENT-01'; }, 'duplicate evidence');
console.log('10 acceptance tests passed');
