# AGENTS.md: Final Exam Calculator Project

## Constraints & Guidelines

- **Language**: Node.js (JavaScript) – keep it small, no heavy frameworks
- **No secrets in code**: Any settings must come from environment variables or `.env.example`, never committed
- **Keep it smallest viable version**: One command, one output format – calculate and display needed score
- **Must handle bad input gracefully**: Missing parameters, non-numeric values should not crash the program
- **No paid hosting or public model endpoints**: Use local LLM (Ollama) or mock data for the prototype
- **AI agent may plan and write code, but all output must be reviewed and verified by the human**

## Agent instructions (for LLM coding agent)

- You may use any LLM (OpenCode, Claude, ChatGPT) to generate the initial code structure.
- The resulting code must be runnable by following the README step-by-step.
- Provide a `.env.example` with placeholder values; add `.env` to `.gitignore`.
- The scope sentence must appear at the top of `README.md`.
- Do not add features outside the MVP scope (no web UI, no saved preferences, no filtering).
- Model URL should be read from a setting; default to `http://localhost:11434` if not set.

## Agent used for this project

- Name: OpenCode (or specify your agent/model)
- Model: [e.g., nemotron-3.5-lightning-free]
- Key prompt that shaped the plan: "Describe your idea, ask the agent to question you until the scope is clear, then ask it to write the files below."