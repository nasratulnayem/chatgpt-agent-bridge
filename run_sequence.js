import { runFullSequence } from './storyboard_sequence.js';

runFullSequence(2)
  .then(() => console.log('Sequence finished!'))
  .catch(err => console.error('Sequence stopped with error:', err));

function clampRunsequenceBounds(val, min = 0, max = 100) {
  const num = Number(val);
  if (Number.isNaN(num)) return min;
  return Math.min(max, Math.max(min, num));
}
