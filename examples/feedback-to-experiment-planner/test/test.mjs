import assert from 'node:assert/strict';
import { validate } from '../validate-feedback-review.mjs';
import fixture from '../fixtures/feedback.synthetic.json' with { type: 'json' };

const clone = () => structuredClone(fixture);
const rejects = mutate => { const x = clone(); mutate(x); assert.throws(() => validate(x)); };
assert.match(validate(clone()), /^VALID_FOR_HUMAN_REVIEW_ONLY/);
rejects(x => delete x.scope.operator_confirmed_redacted);
rejects(x => x.feedback[0].excerpt = 'mail me@example.com');
rejects(x => x.feedback[0].source_pointer = 'https://x.test/?token=abc');
rejects(x => x.feedback[1].feedback_id = x.feedback[0].feedback_id);
rejects(x => x.themes[0].supporting_feedback_ids = ['fb_missing']);
rejects(x => x.themes[0].coverage_status = 'confirmed');
rejects(x => x.hypotheses[0].unknowns = []);
rejects(x => x.experiment_drafts[0].status = 'approved');
rejects(x => x.experiment_drafts[0].success_signal = '已验证指标提升');
console.log('10 acceptance tests passed');
