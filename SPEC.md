# SPEC: Final Exam Score Calculator MVP

## What it does

Final Exam Score Calculator is a CLI tool that takes a current grade, the weight of current coursework, a target final grade, and the weight of the final exam, then computes the exact score needed on the final exam to achieve the target overall grade.

**User flow:**
1. User runs: `caffe-calculator --current 85 --currentWeight 70 --target 90 --finalWeight 30`
2. Tool calculates: needed = (target - current * current_weight/100) / (final_weight/100)
3. Tool outputs result: needed score, or "already there", or "impossible"

**Example:**
- Current: 85% with 70% weight → contributes 59.5% to final grade
- Target: 90%
- Final weight: 30%
- Need: (90 - 59.5) / 0.3 = 101.7% → impossible
- Target: 90% with final weight 30% and current 88 with 70% weight → need = (90 - 61.6) / 0.3 = 94.7%

## What it does not do

- Does not calculate grade point averages (GPA)
- Does not accept letter grades (A, B, C, etc.) — only numeric percentages
- Does not save search history or user preferences
- Does not provide letter grade conversion

## How a user runs it

```bash
npm start -- --current 85 --currentWeight 70 --target 90 --finalWeight 30
```

## Language/framework

- Node.js with JavaScript
- No external frameworks or dependencies needed
- All math done with native Number operations

## Settings and environment

- `MODEL_URL` - Optional. URL for the LLM model used for parsing. Default: `http://localhost:11434`
- `API_KEY` - Optional. Not required for mock mode.
- `.env.example` is provided with placeholder values; do not commit real keys.
- All parameters required: --current, --currentWeight, --target, --finalWeight