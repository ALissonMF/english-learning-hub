// Rodar com: npm test
import assert from 'node:assert/strict'
import { INTERVALS, dueLabel, nextBox } from './review.ts'

assert.equal(nextBox(3, 'again'), 0)
assert.equal(nextBox(2, 'almost'), 2)
assert.equal(nextBox(0, 'good'), 1)
assert.equal(nextBox(INTERVALS.length - 1, 'good'), INTERVALS.length - 1)
assert.equal(dueLabel(0), 'amanhã')
assert.equal(dueLabel(1), 'em 3 dias')
console.log('review ok')
