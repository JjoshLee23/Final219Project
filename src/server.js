const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static('public'));

// Parse JSON bodies
app.use(express.json());

// API endpoint to calculate needed final exam score
app.post('/api/calculate', (req, res) => {
  const { current, currentWeight, target, finalWeight } = req.body;

  // Validate inputs
  if (current === undefined || currentWeight === undefined || target === undefined || finalWeight === undefined) {
    return res.status(400).json({ type: 'error', message: 'All four parameters are required.' });
  }

  const currentNum = Number(current);
  const currentWeightNum = Number(currentWeight);
  const targetNum = Number(target);
  const finalWeightNum = Number(finalWeight);

  // Check for valid numbers
  if (isNaN(currentNum) || isNaN(currentWeightNum) || isNaN(targetNum) || isNaN(finalWeightNum) ||
      currentNum < 0 || currentWeightNum < 0 || targetNum < 0 || finalWeightNum < 0) {
    return res.status(400).json({ type: 'error', message: 'All parameters must be valid non-negative numbers.' });
  }

  // Calculate current contribution to final grade
  const currentContribution = currentNum * (currentWeightNum / 100);

  // Check if target is already achieved
  if (currentContribution >= targetNum) {
    return res.json({
      type: 'success',
      alreadyEnough: true,
      message: `You already have enough points! Your current (${currentNum}% with ${currentWeightNum}% weight) gives you ${currentContribution.toFixed(1)}% toward a ${targetNum}% target.`
    });
  }

  // Calculate points needed
  const pointsNeeded = targetNum - currentContribution;

  // Calculate what score needed on final exam
  // needed_on_final = points_needed / (final_weight / 100)
  const neededOnFinal = pointsNeeded / (finalWeightNum / 100);

  // Check if impossible
  if (neededOnFinal > 100) {
    return res.json({
      type: 'error',
      impossible: true,
      message: `⚠️ You would need ${neededOnFinal.toFixed(1)}% on the final exam to achieve a ${targetNum}% overall grade.\nThis is not possible since the maximum score is 100%.\nConsider adjusting your target grade or improving current performance.`
    });
  }

  // Success case
  return res.json({
    type: 'success',
    alreadyEnough: false,
    message: `📝 You need ${neededOnFinal.toFixed(1)}% on the final exam to achieve a ${targetNum}% overall grade.\n   (Current ${currentNum}% with ${currentWeightNum}% weight + ${finalWeightNum}% final exam)`
  });
});

// Serve the HTML file for the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Fallback: serve index.html for any other routes under /calc or other paths
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Final Exam Calculator web server running on http://localhost:${PORT}`);
});