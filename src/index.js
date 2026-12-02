#!/usr/bin/env node

// Simple argument parser for: --key value --key2 value2
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i].startsWith('--')) {
    args[process.argv[i].slice(2)] = process.argv[++i];
  }
}

const current = args.current;
const currentWeight = args.currentWeight;
const target = args.target;
const finalWeight = args.finalWeight;

function isValidNumber(val) {
  return val !== undefined && !isNaN(Number(val)) && Number(val) >= 0;
}

if (current === undefined || currentWeight === undefined || target === undefined || finalWeight === undefined) {
  console.error('Error: All four parameters are required.');
  console.error('Usage: node src/index.js --current 85 --currentWeight 70 --target 90 --finalWeight 30');
  process.exit(1);
}

if (!isValidNumber(current) || !isValidNumber(currentWeight) || !isValidNumber(target) || !isValidNumber(finalWeight)) {
  console.error('Error: All parameters must be valid non-negative numbers.');
  console.error('Usage: node src/index.js --current 85 --currentWeight 70 --target 90 --finalWeight 30');
  process.exit(1);
}

const currentNum = Number(current);
const currentWeightNum = Number(currentWeight);
const targetNum = Number(target);
const finalWeightNum = Number(finalWeight);

// Calculate current contribution to final grade
const currentContribution = currentNum * (currentWeightNum / 100);

// Calculate how much more is needed to reach target
const pointsNeeded = targetNum - currentContribution;

// Calculate what score needed on final exam
// needed_on_final = points_needed / (final_weight / 100)
const neededOnFinal = pointsNeeded / (finalWeightNum / 100);

console.log('=================================');
console.log('Final Exam Score Calculator');
console.log('=================================');
console.log(`Current grade: ${currentNum}%`);
console.log(`Current weight: ${currentWeightNum}% of total grade`);
console.log(`Target final grade: ${targetNum}%`);
console.log(`Final exam weight: ${finalWeightNum}% of total grade`);
console.log('---------------------------------');

// Check if target is already achieved
if (currentContribution >= targetNum) {
  console.log(`You already have enough points! Your current (${currentNum}% with ${currentWeightNum}% weight) gives you ${currentContribution.toFixed(1)}% toward a ${targetNum}% target.`);
} else if (neededOnFinal <= 0) {
  console.log('You already have enough points to reach your target!');
} else if (neededOnFinal > 100) {
  console.log(`⚠️  Impossible: You would need ${neededOnFinal.toFixed(1)}% on the final exam to achieve a ${targetNum}% overall grade.`);
  console.log('This is not possible since the maximum score is 100%.');
  console.log('Consider adjusting your target grade or improving current performance.');
} else {
  console.log(`📝 You need ${neededOnFinal.toFixed(1)}% on the final exam to achieve a ${targetNum}% overall grade.`);
  console.log(`   (Current ${currentNum}% with ${currentWeightNum}% weight + ${finalWeightNum}% final exam)`);
}

console.log('=================================');