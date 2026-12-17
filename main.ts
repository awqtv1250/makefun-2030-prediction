import { mkdirSync, writeFileSync } from 'fs';
// Revised 2030 prediction: fridge, car, robot waiter — and one very human reflex.
const line = "By 2030, my fridge will order oat milk, my car will judge my parking, and I'll still say 'you too' when the robot waiter wishes me a good meal.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
