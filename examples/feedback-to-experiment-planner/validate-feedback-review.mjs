import fs from 'node:fs';

const FORBIDDEN = /(?:[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b(?:token|cookie|authorization)\s*[:=]|https?:\/\/\S*[?&](?:token|email|user)=|\b\+?\d[\d -]{7,}\d\b)/i;
const OVERCLAIM = /(?:已验证|指标提升|成功发布|需求已确认)/;
const SHA256 = /^[a-f0-9]{64}$/;
const fail = message => { throw new Error(message); };

export function validate(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) fail('record must be an object');
  if (!/^feedback_[a-z0-9_]+$/.test(record.review_id || '')) fail('invalid review_id');
  const scope = record.scope || {};
  if (!scope.operator_confirmed_redacted || !/^\d{4}-\d{2}-\d{2}$/.test(scope.source_window?.from || '') || !/^\d{4}-\d{2}-\d{2}$/.test(scope.source_window?.to || '')) fail('missing redaction confirmation or source window');
  if (!Array.isArray(record.feedback) || record.feedback.length === 0) fail('feedback is required');
  const ids = new Set();
  for (const item of record.feedback) {
    if (!/^fb_[a-z0-9_]+$/.test(item.feedback_id || '') || ids.has(item.feedback_id)) fail('invalid or duplicate feedback_id');
    ids.add(item.feedback_id);
    if (!item.source_pointer || !item.source_type || !item.collected_at || !item.excerpt) fail('feedback provenance is required');
    if (FORBIDDEN.test(`${item.source_pointer}\n${item.excerpt}`)) fail('sensitive or remote-link content is forbidden');
  }
  if (!Array.isArray(record.themes) || record.themes.length === 0) fail('themes are required');
  const themes = new Set();
  for (const item of record.themes) {
    if (!/^theme_[a-z0-9_]+$/.test(item.theme_id || '') || themes.has(item.theme_id)) fail('invalid or duplicate theme_id');
    themes.add(item.theme_id);
    if (!item.statement || item.coverage_status !== 'unknown' || !Array.isArray(item.supporting_feedback_ids) || item.supporting_feedback_ids.length === 0) fail('theme needs evidence and unknown coverage');
    for (const id of [...item.supporting_feedback_ids, ...(item.counterexample_feedback_ids || [])]) if (!ids.has(id)) fail('unknown feedback reference');
  }
  if (!Array.isArray(record.hypotheses) || !Array.isArray(record.experiment_drafts)) fail('hypotheses and drafts are required');
  const hypotheses = new Set();
  for (const item of record.hypotheses) {
    if (!/^hyp_[a-z0-9_]+$/.test(item.hypothesis_id || '') || hypotheses.has(item.hypothesis_id)) fail('invalid or duplicate hypothesis_id');
    hypotheses.add(item.hypothesis_id);
    if (!item.if_then?.includes('如果') || !item.if_then?.includes('那么') || item.status !== 'needs_human_review' || !Array.isArray(item.unknowns) || item.unknowns.length === 0) fail('hypothesis is not falsifiable/reviewable');
    for (const id of item.supporting_theme_ids || []) if (!themes.has(id)) fail('unknown theme reference');
  }
  for (const item of record.experiment_drafts) {
    if (!/^exp_[a-z0-9_]+$/.test(item.experiment_id || '') || !hypotheses.has(item.hypothesis_id) || item.status !== 'draft' || item.approval_ref !== null) fail('draft must remain unapproved');
    if (OVERCLAIM.test(JSON.stringify(item))) fail('unsupported outcome claim');
  }
  if (record.evidence_sha256 && !SHA256.test(record.evidence_sha256)) fail('invalid evidence sha256');
  return `VALID_FOR_HUMAN_REVIEW_ONLY ${record.review_id} / ${record.feedback.length} feedback items`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const filename = process.argv[2];
  if (!filename) fail('usage: node validate-feedback-review.mjs <record.json>');
  console.log(validate(JSON.parse(fs.readFileSync(filename, 'utf8'))));
}
