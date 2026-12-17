import { useState, useEffect } from 'react';
import './App.css';

const TOPICS = [
  'Recursion',
  'Arrays & Hashing',
  'Linked List',
  'Trees & BST',
  'Dynamic Programming',
  'Graphs & BFS/DFS'
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

function TopicVisualizer({ topic }) {
  if (topic === 'Recursion') {
    return (
      <div className="visualizer-stage">
        <span className="viz-caption">// Call Stack Unwinding Animation</span>
        <div className="viz-stack">
          <div className="stack-frame">solve(n = 3)</div>
          <div className="stack-frame">solve(n = 2)</div>
          <div className="stack-frame">solve(n = 1)</div>
          <div className="stack-frame">Base Case: n == 0 → return 1</div>
        </div>
      </div>
    );
  }

  if (topic === 'Arrays & Hashing' || topic === 'Dynamic Programming') {
    const labels =
      topic === 'Dynamic Programming'
        ? ['dp[0]=0', 'dp[1]=1', 'dp[2]=1', 'dp[3]=2']
        : ['[0]: 12', '[1]: 45', '[2]: 78', '[3]: 99'];
    return (
      <div className="visualizer-stage">
        <span className="viz-caption">
          {topic === 'Dynamic Programming' ? '// Memoization Table Filling' : '// Contiguous Memory Scan'}
        </span>
        <div className="viz-row">
          {labels.map((val, i) => (
            <div className="viz-cell" key={i}>
              {val}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (topic === 'Linked List') {
    return (
      <div className="visualizer-stage">
        <span className="viz-caption">// Pointer Traversal: head → next → nullptr</span>
        <div className="viz-row">
          <div className="viz-node">10</div>
          <span className="viz-arrow">➔</span>
          <div className="viz-node">20</div>
          <span className="viz-arrow">➔</span>
          <div className="viz-node">30</div>
          <span className="viz-arrow">➔</span>
          <div className="viz-node" style={{ borderColor: '#f15bb5' }}>NULL</div>
        </div>
      </div>
    );
  }

  if (topic === 'Trees & BST') {
    return (
      <div className="visualizer-stage">
        <span className="viz-caption">// Binary Search Tree Traversal (Left &lt; Root &lt; Right)</span>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div className="viz-node" style={{ borderColor: '#fee440' }}>Root (50)</div>
          <div className="viz-row" style={{ gap: '28px' }}>
            <div className="viz-node">Left (25)</div>
            <div className="viz-node">Right (75)</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="visualizer-stage">
      <span className="viz-caption">// Graph Adjacency Wave (BFS / DFS)</span>
      <div className="viz-row">
        <div className="viz-node">Node A</div>
        <span className="viz-arrow">⇄</span>
        <div className="viz-node">Node B</div>
        <span className="viz-arrow">⇄</span>
        <div className="viz-node">Node C</div>
      </div>
    </div>
  );
}

function CyberRobotBoy({
  mood,
  message,
  isQuizActive,
  isSubmitted,
  onAskHint,
  hintLoading,
  hintUsedThisQ,
  onUseFiftyFifty,
  fiftyFiftyUsed
}) {
  const eyeColor =
    mood === 'happy' ? '#10b981' : mood === 'sad' ? '#ef4444' : '#00f5d4';

  return (
    <div className="robot-companion">
      <svg
        className={`robot-avatar ${mood}`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="50" y1="8" x2="50" y2="22" stroke="#fee440" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="7" r="5" fill="#f15bb5" />
        <rect x="12" y="38" width="8" height="22" rx="4" fill="#9b5de5" />
        <rect x="80" y="38" width="8" height="22" rx="4" fill="#9b5de5" />
        <rect x="20" y="22" width="60" height="48" rx="14" fill="#1e293b" stroke="#00f5d4" strokeWidth="3" />
        <rect x="27" y="30" width="46" height="24" rx="8" fill="#060811" />
        {mood === 'happy' ? (
          <>
            <path d="M34 43 Q39 36 44 43" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M56 43 Q61 36 66 43" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : mood === 'sad' ? (
          <>
            <line x1="35" y1="38" x2="43" y2="45" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
            <line x1="43" y1="38" x2="35" y2="45" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
            <line x1="57" y1="38" x2="65" y2="45" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
            <line x1="65" y1="38" x2="57" y2="45" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="39" cy="42" r="4.5" fill={eyeColor} />
            <circle cx="61" cy="42" r="4.5" fill={eyeColor} />
          </>
        )}
        {mood === 'happy' ? (
          <path d="M40 60 Q50 67 60 60" stroke="#fee440" strokeWidth="3" strokeLinecap="round" />
        ) : mood === 'sad' ? (
          <path d="M41 64 Q50 58 59 64" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <line x1="42" y1="61" x2="58" y2="61" stroke="#00f5d4" strokeWidth="3" strokeLinecap="round" />
        )}
        <path d="M32 74 H68 L74 92 H26 Z" fill="#1e293b" stroke="#9b5de5" strokeWidth="2.5" />
        <circle cx="50" cy="83" r="4" fill="#00f5d4" />
      </svg>

      <div className="robot-speech">
        <span className="robot-name-tag">🤖 BYTE-BOT // AI CO-PILOT</span>
        <span>{message}</span>

        {isQuizActive && !isSubmitted && (
          <div className="bot-lifeline-bar">
            <button
              className="lifeline-btn"
              onClick={onAskHint}
              disabled={hintLoading || hintUsedThisQ}
            >
              {hintLoading ? '🧠 Thinking...' : hintUsedThisQ ? '✔ Hint Given' : '🧠 Ask AI Hint'}
            </button>
            <button
              className="lifeline-btn bomb"
              onClick={onUseFiftyFifty}
              disabled={fiftyFiftyUsed}
            >
              {fiftyFiftyUsed ? '💣 50/50 Used' : '💣 50/50 Zap'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [countdown, setCountdown] = useState(null);

  const [topic, setTopic] = useState('Recursion');
  const [difficulty, setDifficulty] = useState('Easy');
  const [gameState, setGameState] = useState('home');
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [aiHint, setAiHint] = useState('');
  const [hintLoading, setHintLoading] = useState(false);
  const [eliminatedIndices, setEliminatedIndices] = useState([]);
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false);
  const [remedialLoading, setRemedialLoading] = useState(false);
  const [remedialPracticed, setRemedialPracticed] = useState(false);

  const [score, setScore] = useState(0);
  const [totalCareerXP, setTotalCareerXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const [playerName, setPlayerName] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [savingScore, setSavingScore] = useState(false);

  // Auto-scroll to top on screen or question change so header never clips
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [gameState, currentIdx]);

  useEffect(() => {
    const splashTimer = setTimeout(() => setShowSplash(false), 3400);
    return () => clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    if (gameState !== 'quiz' || isSubmitted || countdown !== null) return;
    if (timeLeft === 0) {
      handleAnswerSubmit();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [gameState, timeLeft, isSubmitted, countdown]);

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data);
      }
    } catch (err) {
      console.error('Leaderboard fetch error:', err);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const triggerBattleCountdown = (loadedQuestions) => {
    setQuestions(loadedQuestions);
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setSelectedIdx(null);
    setIsSubmitted(false);
    setScoreSaved(false);
    setAiHint('');
    setEliminatedIndices([]);
    setFiftyFiftyUsed(false);
    setRemedialPracticed(false);
    setTimeLeft(30);

    setCountdown(3);
    setTimeout(() => setCountdown(2), 700);
    setTimeout(() => setCountdown(1), 1400);
    setTimeout(() => setCountdown('START! ⚡'), 2100);
    setTimeout(() => {
      setCountdown(null);
      setGameState('quiz');
    }, 2800);
  };

  const startBattle = async () => {
    setLoading(true);
    try {
      const url = `http://localhost:5000/api/quiz?topic=${encodeURIComponent(topic)}&difficulty=${encodeURIComponent(difficulty)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok && data.questions && data.questions.length > 0) {
        triggerBattleCountdown(data.questions);
      } else {
        alert(data.error || 'Failed to generate AI questions.');
      }
    } catch (err) {
      console.error(err);
      alert('Cannot connect to backend server (Port 5000).');
    } finally {
      setLoading(false);
    }
  };

  const handleAskHint = async () => {
    const currentQ = questions[currentIdx];
    if (!currentQ || hintLoading || aiHint) return;
    setHintLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          question: currentQ.question,
          codeSnippet: currentQ.codeSnippet
        })
      });
      const data = await res.json();
      if (res.ok && data.hint) {
        setAiHint(data.hint);
      }
    } catch (err) {
      console.error('Hint error:', err);
    } finally {
      setHintLoading(false);
    }
  };

  const handleFiftyFifty = () => {
    const currentQ = questions[currentIdx];
    if (!currentQ || fiftyFiftyUsed) return;
    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== currentQ.correctIndex);
    const shuffled = wrongIndices.sort(() => Math.random() - 0.5);
    setEliminatedIndices(shuffled.slice(0, 2));
    setFiftyFiftyUsed(true);
    if (shuffled.slice(0, 2).includes(selectedIdx)) {
      setSelectedIdx(null);
    }
  };

  const handleLoadRemedial = async () => {
    const currentQ = questions[currentIdx];
    if (!currentQ || remedialLoading) return;
    setRemedialLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/remedial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          failedQuestion: currentQ.question,
          wrongAnswer: selectedIdx !== null ? currentQ.options[selectedIdx] : 'Timed out'
        })
      });
      const data = await res.json();
      if (res.ok && data.remedialQuestion) {
        const updated = [...questions];
        updated.splice(currentIdx + 1, 0, data.remedialQuestion);
        setQuestions(updated);
        setRemedialPracticed(true);
        setCurrentIdx((prev) => prev + 1);
        setSelectedIdx(null);
        setIsSubmitted(false);
        setAiHint('');
        setEliminatedIndices([]);
        setTimeLeft(30);
      }
    } catch (err) {
      console.error('Remedial error:', err);
    } finally {
      setRemedialLoading(false);
    }
  };

  const handleAnswerSubmit = () => {
    if (isSubmitted) return;
    setIsSubmitted(true);

    const currentQ = questions[currentIdx];
    if (selectedIdx === currentQ.correctIndex) {
      const earned = 10 + streak * 5;
      setScore((prev) => prev + earned);
      setTotalCareerXP((prev) => prev + earned);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setIsSubmitted(false);
      setAiHint('');
      setEliminatedIndices([]);
      setRemedialPracticed(false);
      setTimeLeft(30);
    } else {
      setGameState('result');
    }
  };

  const handleSaveScore = async () => {
    if (!playerName.trim() || savingScore) return;
    setSavingScore(true);
    try {
      const res = await fetch('http://localhost:5000/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName: playerName.trim(),
          topic,
          difficulty,
          score
        })
      });
      if (res.ok) {
        setScoreSaved(true);
        fetchLeaderboard();
      }
    } catch (err) {
      console.error('Save score error:', err);
    } finally {
      setSavingScore(false);
    }
  };

  const currentQ = questions[currentIdx];

  const getRobotState = () => {
    if (gameState === 'home') {
      return {
        mood: 'idle',
        message: `Topic locked: ${topic}! During battle, tap "Ask AI Hint" or "50/50 Zap" anytime you need backup!`
      };
    }
    if (gameState === 'quiz' && currentQ) {
      if (!isSubmitted) {
        if (aiHint) {
          return { mood: 'happy', message: `💡 HINT: ${aiHint}` };
        }
        return {
          mood: 'idle',
          message:
            timeLeft <= 10
              ? `Only ${timeLeft}s left! Need a quick AI Hint or 50/50 Zap?`
              : `Stuck on this C++ snippet? Tap "Ask AI Hint" below and I'll analyze it for you!`
        };
      }
      if (selectedIdx === currentQ.correctIndex) {
        return {
          mood: 'happy',
          message: `BOOM! Critical Hit! Your ${topic} mastery is rising!`
        };
      }
      return {
        mood: 'sad',
        message: `Syntax trap! Use "Practice Similar Question" below to master this concept before moving on.`
      };
    }
    return {
      mood: score >= 20 ? 'happy' : 'idle',
      message: `Battle complete with ${score} XP! Save your score to the leaderboard below!`
    };
  };

  const robot = getRobotState();

  return (
    <div className="arena-wrapper">
      {showSplash && (
        <div className="laptop-intro-stage">
          <div className="laptop-3d">
            <div className="laptop-lid">
              <div className="laptop-screen-glow">
                <div style={{ fontSize: '2rem' }}>⚡🤖</div>
                <div
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: '#00f5d4',
                    marginTop: '6px'
                  }}
                >
                  C++ DSA ARENA
                </div>
                <div style={{ fontSize: '0.65rem', color: '#fee440', marginTop: '4px' }}>
                  BOOTING AI ENGINE...
                </div>
              </div>
            </div>
            <div className="laptop-base"></div>
          </div>
          <p style={{ color: '#94a3b8', marginTop: '24px', fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem', letterSpacing: '2px' }}>
            OPENING BATTLE TERMINAL...
          </p>
        </div>
      )}

      {countdown !== null && (
        <div className="countdown-overlay">
          <div style={{ width: '90%', maxWidth: '420px', marginBottom: '18px' }}>
            <TopicVisualizer topic={topic} />
          </div>
          <div key={countdown} className="countdown-num">
            {countdown}
          </div>
          <p style={{ color: '#00f5d4', marginTop: '10px', fontFamily: 'Orbitron, sans-serif' }}>
            INITIALIZING {topic.toUpperCase()} CHALLENGES...
          </p>
        </div>
      )}

      <header className="arena-header">
        <h1 className="arena-title">⚡ C++ DSA Visual Quiz Arena</h1>
        <span className="ai-badge">✨ AI Adaptive Battle Mode</span>
      </header>

      <CyberRobotBoy
        mood={robot.mood}
        message={robot.message}
        isQuizActive={gameState === 'quiz'}
        isSubmitted={isSubmitted}
        onAskHint={handleAskHint}
        hintLoading={hintLoading}
        hintUsedThisQ={Boolean(aiHint)}
        onUseFiftyFifty={handleFiftyFifty}
        fiftyFiftyUsed={fiftyFiftyUsed}
      />

      {gameState === 'home' && (
        <>
          <div className="pop-card">
            <span className="section-label">1. Select C++ DSA Topic (Live Preview)</span>
            <div className="topic-grid">
              {TOPICS.map((item) => (
                <button
                  key={item}
                  className={`topic-pill ${topic === item ? 'active' : ''}`}
                  onClick={() => setTopic(item)}
                >
                  {topic === item ? `✦ ${item}` : item}
                </button>
              ))}
            </div>
            <TopicVisualizer topic={topic} />
          </div>

          <div className="pop-card">
            <span className="section-label">2. Select Arena Difficulty</span>
            <div className="difficulty-row">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  className={`diff-btn ${level} ${difficulty === level ? 'active' : ''}`}
                  onClick={() => setDifficulty(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="pop-card">
            <span className="section-label">3. Ready to Enter?</span>
            <button className="start-btn" onClick={startBattle} disabled={loading}>
              {loading ? `⚡ Building ${topic} Arena...` : `🚀 Start ${topic} Battle`}
            </button>
          </div>

          <div className="flag-tower-card" key={totalCareerXP}>
            <span className="section-label">🚩 Coding Arena Flag Tower (Bottom → Top)</span>
            <div className="flag-levels-list">
              <div className="flag-step unlocked">
                <span>🚩 Level 1: C++ Syntax Scout (Base)</span>
                <span style={{ color: '#00f5d4', fontWeight: 700 }}>ACTIVE</span>
              </div>
              <div className={`flag-step ${totalCareerXP >= 20 ? 'unlocked' : ''}`}>
                <span>🚩 Level 2: Logic & Pointer Warrior (20+ XP)</span>
                <span style={{ color: totalCareerXP >= 20 ? '#fee440' : '#64748b', fontWeight: 700 }}>
                  {totalCareerXP >= 20 ? 'UNLOCKED' : `${totalCareerXP}/20 XP`}
                </span>
              </div>
              <div className={`flag-step ${totalCareerXP >= 50 ? 'unlocked' : ''}`}>
                <span>🏆 Level 3: Grandmaster Algo Architect (50+ XP)</span>
                <span style={{ color: totalCareerXP >= 50 ? '#f15bb5' : '#64748b', fontWeight: 700 }}>
                  {totalCareerXP >= 50 ? 'UNLOCKED' : `${totalCareerXP}/50 XP`}
                </span>
              </div>
            </div>
          </div>
        </>
      )}

      {gameState === 'quiz' && currentQ && (
        <>
          <div className="hud-bar">
            <span className="hud-pill">
              Question {currentIdx + 1} / {questions.length}
            </span>
            <span className="hud-pill">🔥 Streak: {streak}</span>
            <span className="hud-pill">🏆 XP: {score}</span>
            <span className="hud-pill timer">⏱ {timeLeft}s</span>
          </div>

          <div className="question-box" key={currentIdx}>
            <p className="question-text">{currentQ.question}</p>
            {currentQ.codeSnippet && (
              <pre className="code-block">{currentQ.codeSnippet}</pre>
            )}
          </div>

          <div className="options-stack">
            {currentQ.options.map((opt, idx) => {
              let cardClass = 'option-card';

              if (eliminatedIndices.includes(idx)) {
                cardClass += ' eliminated';
              } else if (isSubmitted) {
                if (idx === currentQ.correctIndex) cardClass += ' correct';
                else if (idx === selectedIdx) cardClass += ' wrong';
              } else if (selectedIdx === idx) {
                cardClass += ' selected';
              }

              return (
                <button
                  key={idx}
                  className={cardClass}
                  disabled={isSubmitted || eliminatedIndices.includes(idx)}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <div
              className="pop-card"
              style={{
                borderLeft: `4px solid ${selectedIdx === currentQ.correctIndex ? '#10b981' : '#ef4444'}`,
                padding: '18px 20px',
                marginBottom: '18px'
              }}
            >
              <strong style={{ color: selectedIdx === currentQ.correctIndex ? '#10b981' : '#f87171' }}>
                {selectedIdx === currentQ.correctIndex ? '✅ Correct!' : '❌ Incorrect!'}
              </strong>
              {currentQ.explanation && (
                <p style={{ marginTop: '6px', color: '#e2e8f0', fontSize: '0.95rem' }}>
                  {currentQ.explanation}
                </p>
              )}

              <div className="feedback-actions">
                {selectedIdx !== currentQ.correctIndex && !remedialPracticed ? (
                  <button
                    className="remedial-inline-btn"
                    onClick={handleLoadRemedial}
                    disabled={remedialLoading}
                  >
                    {remedialLoading ? '⚡ Generating Practice...' : '🔁 Practice Similar Question'}
                  </button>
                ) : (
                  <div></div>
                )}

                <button className="submit-answer-btn" onClick={handleNext}>
                  {currentIdx + 1 < questions.length ? 'Next Question ➔' : 'View Final Score 🏆'}
                </button>
              </div>
            </div>
          )}

          {!isSubmitted && (
            <div className="action-footer">
              <button
                className="submit-answer-btn"
                disabled={selectedIdx === null}
                onClick={handleAnswerSubmit}
              >
                ✔ Submit Answer
              </button>
            </div>
          )}
        </>
      )}

      {gameState === 'result' && (
        <div className="victory-card">
          <div className="trophy-icon">🏆</div>
          <h2>Arena Battle Completed!</h2>
          <p style={{ color: '#94a3b8', marginTop: '6px' }}>
            Topic: <strong>{topic}</strong> ({difficulty})
          </p>

          <div className="xp-ring">
            <span className="xp-number">{score}</span>
            <span style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>TOTAL XP</span>
          </div>

          {!scoreSaved ? (
            <div className="save-score-row">
              <input
                type="text"
                className="player-input"
                placeholder="Enter your name for Leaderboard..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
              />
              <button className="submit-answer-btn" onClick={handleSaveScore} disabled={savingScore}>
                {savingScore ? 'Saving...' : 'Save XP'}
              </button>
            </div>
          ) : (
            <p style={{ color: '#00f5d4', fontWeight: 600, marginBottom: '16px' }}>
              ✅ Score saved to MongoDB Leaderboard!
            </p>
          )}

          <button
            className="start-btn"
            style={{ maxWidth: '320px', marginTop: '10px' }}
            onClick={() => setGameState('home')}
          >
            🔄 Play Another Topic
          </button>

          {leaderboard.length > 0 && (
            <div className="leaderboard-box">
              <span className="section-label" style={{ marginBottom: '10px' }}>
                🔥 Top Arena Warriors
              </span>
              {leaderboard.map((entry, i) => (
                <div key={entry._id || i} className="lb-row">
                  <span>
                    #{i + 1} <strong>{entry.playerName}</strong> ({entry.topic})
                  </span>
                  <span style={{ color: '#fee440', fontWeight: 700 }}>{entry.score} XP</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}