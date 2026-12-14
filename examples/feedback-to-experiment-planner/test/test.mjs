import assert from 'node:assert/strict';
import { validate } from '../validate-feedback-review.mjs';

const fixture = {
  review_id: 'feedback_demo_20261214',
  scope: { product_area: 'demo', source_window: { from: '2026-11-01', to: '2026-11-30' }, operator_confirmed_redacted: true },
  feedback: [
    { feedback_id: 'fb_a', source_type: 'synthetic_demo', source_pointer: 'demo/a', excerpt: '入口不容易找到', collected_at: '2026-11-08' },
    { feedback_id: 'fb_b', source_type: 'synthetic_demo', source_pointer: 'demo/b', excerpt: '入口可以使用', collected_at: '2026-11-12' }
  ],
  themes: [{ theme_id: 'theme_entry', statement: '部分记录提到入口难找', supporting_feedback_ids: ['fb_a'], counterexample_feedback_ids: ['fb_b'], coverage_status: 'unknown' }],
  hypotheses: [{ hypothesis_id: 'hyp_entry', if_then: '如果强化入口，那么查找困难可能减少', supporting_theme_ids: ['theme_entry'], unknowns: ['覆盖未知'], status: 'needs_human_review' }],
  experiment_drafts: [{ experiment_id: 'exp_entry', hypothesis_id: 'hyp_entry', status: 'draft', approval_ref: null }]
};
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
