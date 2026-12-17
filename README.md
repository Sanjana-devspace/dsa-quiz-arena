# ⚡ C++ DSA Visual Quiz Arena

An interactive, gamified full-stack web application built with the **MERN Stack** and **Google Gemini AI** (`@google/genai`) to practice C++17 Data Structures and Algorithms through live visualizations, adaptive AI coaching, and persistent XP leaderboards.

---

## 🚀 Key Features

- **🎮 Arcade-Style Cyber-Neon UI:**
  - 3D laptop-opening splash intro and battle countdown overlays (`3... 2... 1... START!`).
  - Live data-structure animations for **Recursion (Call Stack)**, **Arrays & Hashing**, **Linked Lists**, **Trees & BST**, **Dynamic Programming**, and **Graphs**.
  - Bottom-to-top rising **Coding Arena Flag Tower** tracking career XP milestones.
- **🤖 Byte-Bot AI Co-Pilot & Lifelines:**
  - **Ask AI Hint (`🧠`):** Fetches a real-time conceptual clue from Gemini AI without spoiling the answer.
  - **50/50 Zap (`💣`):** Eliminates two incorrect choices per battle round.
  - **Adaptive Remedial Engine (`🔁`):** Dynamically generates a targeted follow-up question on the exact same C++ concept whenever an answer is missed.
- **🏆 Persistent MongoDB Leaderboard:**
  - Streak-based XP scoring system (`+10 XP` base + streak bonus) persisted in **MongoDB Atlas**.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), Custom CSS3 Animations & Keyframes
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose ODM
- **AI Integration:** `@google/genai` (`gemini-3.5-flash-lite` with structured JSON output)

---

## 📁 Project Structure

```text
dsa-quiz-arena/
├── .gitignore
├── README.md
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       └── main.jsx
└── server/
    ├── .env.example
    ├── index.js
    └── package.json
```

---

## ⚙️ Local Setup & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/Sanjana-devspace/dsa-quiz-arena.git](https://github.com/Sanjana-devspace/dsa-quiz-arena.git)
cd dsa-quiz-arena
```

### 2. Backend Setup (`server/`)
```bash
cd server
npm install
```
Create a `.env` file inside `server/`:
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=your_mongodb_connection_string
```
Start the backend server:
```bash
node index.js
```

### 3. Frontend Setup (`client/`)
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/quiz?topic=...&difficulty=...` | Generates 3 C++17 DSA MCQs with code snippets and explanations |
| `POST` | `/api/hint` | Generates a 1-sentence AI conceptual hint for the active question |
| `POST` | `/api/remedial` | Generates an adaptive follow-up question after an incorrect answer |
| `POST` | `/api/scores` | Saves player name, topic, difficulty, and XP score to MongoDB |
| `GET` | `/api/leaderboard` | Retrieves the top 5 highest-scoring players |