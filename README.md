# Duelaris AI Arena

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Arena-7c3aed?style=for-the-badge)](https://duelaris-ai-arena.vercel.app)

**Duelaris AI Arena** is a full-stack AI answer comparison app. Enter a question, let two different AI models generate answers in parallel, and let an AI judge evaluate both responses, assign scores, explain its decision, and identify the winner.

The project uses **LangGraph** to orchestrate the workflow and **LangChain** to connect the models.

---

## How It Works

1. The user submits a question from the React frontend.
2. The frontend sends it to the backend through `POST /invoke`.
3. Express applies a rate limit before starting the AI workflow.
4. LangGraph calls the **Groq** and **NVIDIA Nemotron 3.5 Super VL** models concurrently. Nemotron is accessed through OpenRouter.
5. The **NVIDIA Nemotron 3.5 Super VL** model, accessed through OpenRouter, evaluates both answers.
6. The judge returns two scores (0–10) and a reason for each score.
7. The frontend displays both answers, the judge's evaluation, and the winner (or a tie).

```text
                         User Question
                               |
                               v
                         React Frontend
                               |
                         POST /invoke
                               |
                               v
                         Express Backend
                               |
                          Rate Limiter
                       3 requests / minute
                               |
                               v
                          LangGraph
                               |
                    +----------+----------+
                    |                     |
                    v                     v
               Groq Model        NVIDIA Nemotron Model
               Solution 1             Solution 2
                                      via OpenRouter
                    |                     |
                    +----------+----------+
                               |
                               v
                         AI Judge Agent
                  NVIDIA Nemotron 3.5 Super VL
                     via OpenRouter
                               |
                    +----------+----------+
                    |                     |
                    v                     v
              Score 0–10             Reasoning
                    |                     |
                    +----------+----------+
                               |
                               v
                         Battle Result
                               |
                               v
                     Comparison UI + Winner
```

The two solution calls run in parallel with `Promise.all()`. The judge runs after both answers are available. Its structured response is validated using a Zod schema. The same NVIDIA Nemotron model is used for the second answer and the judging step.

---

## Features

- ⚔️ Compare two AI-generated answers to the same question
- 🤖 Generate answers concurrently with Groq and NVIDIA Nemotron 3.5 Super VL through OpenRouter
- ⚖️ Evaluate both answers with NVIDIA Nemotron 3.5 Super VL through OpenRouter
- 📊 Score each answer from 0 to 10
- 🧠 Show separate reasoning for each score
- 🏆 Highlight the winner or show a tie
- 🛡️ Rate-limit battle requests to reduce excessive API usage
- ⏱️ Show a cooldown countdown when the rate limit is reached
- ✍️ Render Markdown and syntax-highlight code in model responses
- 💡 Provide example prompts to try
- ⏳ Show loading skeletons and animated score displays
- 📱 Responsive React interface
- 🧯 Display API and request errors in the UI

---

## Tech Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React 19 | Build the user interface |
| Vite | Frontend development server and build tool |
| Tailwind CSS 4 | Styling |
| Axios | Call the backend API |
| React Markdown | Render AI responses and judge reasoning |
| rehype-highlight / highlight.js | Syntax highlighting for code blocks |

### Backend

| Technology / Package | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express 5 | HTTP API |
| TypeScript | Backend application code |
| LangChain | Model integration and judge agent |
| LangGraph | Orchestrate the AI battle workflow |
| `@langchain/groq` | Connect to Groq |
| `@langchain/openai` | OpenAI-compatible client used to connect to OpenRouter |
| OpenRouter | Route NVIDIA Nemotron 3.5 Super VL requests for solution generation and judging |
| Zod | Define and validate graph state and judge output |
| express-rate-limit | Limit requests to the battle endpoint |
| dotenv | Load environment variables |
| cors | Configure frontend/backend cross-origin access |

---

## Project Structure

```text
Duelaris-AI-Arena/
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.ts
│   └── src/
│       ├── app.ts
│       ├── config/
│       │   └── config.ts
│       ├── middleware/
│       │   └── rateLimit.middleware.ts
│       └── services/
│           ├── models.service.ts
│           └── graph.ai.service.ts
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── app/
        │   └── App.jsx
        ├── components/
        │   ├── BattleResults.jsx
        │   ├── Header.jsx
        │   ├── Icons.jsx
        │   ├── JudgeCard.jsx
        │   ├── ModelCard.jsx
        │   └── QuestionInput.jsx
        ├── index.css
        └── main.jsx
```

---

## Getting Started

### Prerequisites

- Node.js and npm
- A Groq API key
- An OpenRouter API key

### 1. Clone the repository

```bash
git clone https://github.com/Ashish2k04/Duelaris-AI-Arena.git
cd Duelaris-AI-Arena
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY_FOR_RESPONSE=your_openrouter_api_key
OPENROUTER_API_KEY_FOR_JUDGE=your_openrouter_api_key
FRONTEND_URL=http://localhost:5173
```

The two OpenRouter variables can use the same API key. They are kept separate in the configuration so the response-generation and judge requests can be managed independently if needed.

Replace each placeholder with the API key from the corresponding provider. The backend uses:

- **Groq** for the first solution model.
- **NVIDIA Nemotron 3.5 Super VL through OpenRouter** for the second solution model.
- **NVIDIA Nemotron 3.5 Super VL through OpenRouter** for the judge model.

The configured OpenRouter model ID for both requests is:

```text
nvidia/nemotron-3.5-super-vl:free
```

Keep API keys on the backend. Do not commit `.env` or expose provider keys in frontend code.

Start the backend:

```bash
npm run dev
```

The backend reads `PORT` from the environment. With the example above, it runs at `http://localhost:3000`.

### 3. Set up the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Vite serves the frontend at `http://localhost:5173` by default.

The frontend reads the backend base URL from `VITE_BACKEND_URL`. For local development, it defaults to `http://localhost:3000`. For deployment, configure `VITE_BACKEND_URL` in the frontend hosting environment with the backend base URL. Do not append `/invoke`; the frontend adds that route.

### Environment variable reference

| Variable | Used by | Description |
| --- | --- | --- |
| `PORT` | Backend | Port used by Express |
| `GROQ_API_KEY` | Backend | API key for the first answer model |
| `OPENROUTER_API_KEY_FOR_RESPONSE` | Backend | API key for NVIDIA Nemotron 3.5 Super VL solution generation through OpenRouter |
| `OPENROUTER_API_KEY_FOR_JUDGE` | Backend | API key for NVIDIA Nemotron 3.5 Super VL judging through OpenRouter |
| `FRONTEND_URL` | Backend | Allowed frontend origin for CORS |
| `VITE_BACKEND_URL` | Frontend | Backend base URL used by Axios |

---

## API

### Health check

```http
GET /
```

Example response:

```json
{
  "status": "ok"
}
```

The backend also exposes:

```http
GET /health
```

Example response:

```json
{
  "status": "Health ok."
}
```

### Run an AI battle

```http
POST /invoke
Content-Type: application/json
```

Request body:

```json
{
  "input": "Explain how a neural network learns."
}
```

The `input` property contains the question that both answer models receive.

Successful response shape:

```json
{
  "message": "Graph executed successfully.",
  "status": true,
  "data": {
    "problem": "Explain how a neural network learns.",
    "solution_1": "Answer generated by the first model...",
    "solution_2": "Answer generated by the second model...",
    "judge": {
      "solution_1_score": 8,
      "solution_2_score": 9,
      "solution_1_reasoning": "Reason for the first score...",
      "solution_2_reasoning": "Reason for the second score..."
    }
  }
}
```

The response above is an example of the API shape. Actual answers, scores, and reasoning depend on the models and the submitted question. The judge schema constrains both scores to the range 0–10.

---

## Rate Limiting

The backend applies `express-rate-limit` to the battle endpoint.

- **Endpoint:** `POST /invoke`
- **Limit:** 3 requests per client IP
- **Window:** 1 minute
- **Limit message:** `Too many requests, please try again later.`

When the limit is reached, the backend returns HTTP `429 Too Many Requests`. The frontend reads the `Retry-After` header when available and displays a cooldown countdown while disabling the Battle button.

The current limiter uses the default in-memory store. For a horizontally scaled deployment with multiple backend instances, configure a shared rate-limit store if request counts must be consistent across instances.

---

## Workflow Details

### 1. Generate two solutions

The LangGraph solution node sends the same prompt to Groq and NVIDIA Nemotron 3.5 Super VL concurrently using `Promise.all()`. The Nemotron request is routed through OpenRouter. Their text responses are stored as `solution_1` and `solution_2` in the graph state.

### 2. Judge both solutions

After both answers are ready, the judge node sends the original question and both answers to an agent powered by **NVIDIA Nemotron 3.5 Super VL via OpenRouter**.

The judge returns four structured fields:

- `solution_1_score`
- `solution_2_score`
- `solution_1_reasoning`
- `solution_2_reasoning`

Zod validates the scores as numbers between 0 and 10.

### 3. Display the result

The frontend displays the two model responses, their scores, and the judge's reasoning. The higher-scoring answer is marked as the winner. If both scores are equal, the UI displays a tie.

---

## Frontend Experience

- Question input with a 2,000-character limit
- Submit with the Battle button or `Ctrl + Enter`
- Example question chips
- Loading skeletons while the workflow runs
- Separate response cards for both models
- Markdown rendering and syntax-highlighted code
- Animated score displays and winner badges
- Judge score comparison and reasoning
- Automatic scroll to the results section
- Error feedback and rate-limit cooldown state

---

## Deployment Notes

- Deploy the backend and frontend separately.
- Configure `GROQ_API_KEY`, `OPENROUTER_API_KEY_FOR_RESPONSE`, and `OPENROUTER_API_KEY_FOR_JUDGE` as backend environment variables.
- Set backend `FRONTEND_URL` to the deployed frontend origin.
- Set frontend `VITE_BACKEND_URL` to the deployed backend base URL.
- Never put provider API keys in frontend environment variables or commit them to Git.
- Free model availability, rate limits, and response times are controlled by the upstream providers and may change.

---

## Important Notes

- API keys are used by the backend only.
- The two answer models execute in parallel; the judge executes after both answers are available.
- NVIDIA Nemotron 3.5 Super VL through OpenRouter is used for both the second answer and the judge.
- The judge provides an AI-generated evaluation, not a guarantee of factual correctness. Since the same model is used for one of the answers and for judging, its evaluation may be affected by self-evaluation bias.
- The displayed winner is based on the judge's scores.
- Provider latency and free-tier availability can vary.

---

## Live Demo

Try Duelaris AI Arena: https://duelaris-ai-arena.vercel.app

---

Built with React, Express, LangChain, and LangGraph.
