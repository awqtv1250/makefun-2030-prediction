import { mkdirSync, writeFileSync } from 'fs';
// Revised 2030 prediction, assembled piece by piece:
// smart fridge, judgmental car, robot waiter, one very human reflex.
const parts = [
  'By 2030, my fridge will order oat milk, ',
  'my car will judge my parking, ',
  "and I'll still say 'you too' ",
  'when the robot waiter wishes me a good meal.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
