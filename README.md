# Final Exam Score Calculator

[Students] waste time calculating what they need on finals. The smallest version is a one-command tool that computes the exact score needed on a final exam.

## Prerequisites

- Node.js >= 18
- npm

## Running the project

### CLI Mode (terminal)

```bash
# Install dependencies
npm install

# Calculate needed final exam score
npm start -- --current 85 --currentWeight 70 --target 90 --finalWeight 30
```

### 📊 Formula

The calculator uses this formula:

$$
\text{Needed} = \frac{\text{Target} - (\text{Current} \times \frac{\text{CurrentWeight}}{100})}{\frac{\text{FinalWeight}}{100}}
$$

**Visual Flow:**

```mermaid
flowchart TB
    C[Current Grade] -->|× CurrentWeight/100| Cc[Current Contribution]
    T[Target Grade] -->|−| D[Points Needed]
    D ÷ FW[FinalWeight/100] --> N[Needed on Final]
    
    style C fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    style T fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    style Cc fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style D fill:#fff9c4,stroke:#f9a825,stroke-width:2px
    style N fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

**Plain Steps:**

1. 📋 **Current contribution** = Current × (CurrentWeight ÷ 100)  
   *Your current grade's share of the total grade*

2. ➡️ **Points needed** = Target − Current contribution  
   *How many percentage points you still need to reach your goal*

3. ➡️ **Needed on final** = Points needed ÷ (FinalWeight ÷ 100)  
   *What percentage you need on the final exam to get the points needed*

### Example output

```
$ npm start -- --current 85 --currentWeight 70 --target 90 --finalWeight 30
=================================
Final Exam Score Calculator
=================================
Current grade: 85%
Current weight: 70% of total grade
Target final grade: 90%
Final exam weight: 30% of total grade
---------------------------------
📝 You need 96.7% on the final exam to achieve a 90% overall grade.
   (Current 85% with 70% weight + 30% final exam)
=================================
```

### Impossible target example

```
$ npm start -- --current 85 --currentWeight 70 --target 100 --finalWeight 30
=================================
Final Exam Score Calculator
=================================
Current grade: 85%
Current weight: 70% of total grade
Target final grade: 100%
Final exam weight: 30% of total grade
---------------------------------
⚠️  Impossible: You would need 113.3% on the final exam to achieve a 100% overall grade.
This is not possible since the maximum score is 100%.
Consider adjusting your target grade or improving current performance.
=================================
```

### Already there example

```
$ npm start -- --current 92 --currentWeight 70 --target 90 --finalWeight 30
=================================
Final Exam Score Calculator
=================================
Current grade: 92%
Current weight: 70% of total grade
Target final grade: 90%
Final exam weight: 30% of total grade
---------------------------------
You already have enough points! Your current (92% with 70% weight) gives you 64.4% toward a 90% target.
=================================
```

## Running the project (Web Mode)

```bash
# Install dependencies (includes Express)
npm install

# Start the web server
npm run web
# Then open http://localhost:3000 in your browser
```

### Web interface features:

- Enter your current grade, weight, target grade, and final exam weight
- Click "Calculate" to see the result
- Results display with color coding:
  - **Green**: Score needed on final
  - **Green**: You already have enough points
  - **Red**: Target is impossible

### Example web usage:

1. Open `http://localhost:3000` in your browser
2. Enter: Current grade 85, Current weight 70, Target 90, Final weight 30
3. Click "Calculate"
4. See: "You need 96.7% on the final exam to achieve a 90% overall grade."

## Running the project (Container Mode)

```bash
podman build -t final-exam-calculator .
podman run --rm final-exam-calculator        # CLI mode
# Or for web mode:
podman run -p 8080:3000 --rm final-exam-calculator  # then open http://localhost:8080
```

## Settings

- `MODEL_URL` - Optional. URL for the LLM model used for parsing. Default: `http://localhost:11434`
- `API_KEY` - Optional. Not required for mock mode.
- `.env.example` is provided with placeholder values; do not commit real keys.