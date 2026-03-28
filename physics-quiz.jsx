import { useState, useCallback } from "react";

const TOPICS = {
  1: [
    { name: "Introduction to Physics", icon: "🔬" },
    { name: "Measurements I", icon: "📏" },
    { name: "Force", icon: "💪" },
    { name: "Pressure", icon: "⬇️" },
    { name: "Particulate Nature of Matter", icon: "⚛️" },
    { name: "Thermal Expansion", icon: "🌡️" },
    { name: "Heat Transfer", icon: "🔥" },
    { name: "Rectilinear Propagation of Light and Reflection at Plane Surfaces", icon: "💡" },
    { name: "Electrostatics I", icon: "⚡" },
    { name: "Cells and Simple Circuits", icon: "🔋" },
  ],
  2: [
    { name: "Magnetism", icon: "🧲" },
    { name: "Charge Flow", icon: "⚡" },
    { name: "Effects of Electric Current", icon: "🔌" },
    { name: "Reflection at Curved Surfaces", icon: "🪞" },
    { name: "Waves I", icon: "〰️" },
    { name: "Sound", icon: "🔊" },
    { name: "Density and Relative Density", icon: "🧪" },
    { name: "Floating and Sinking", icon: "🚢" },
    { name: "Pressure in Fluids", icon: "💧" },
    { name: "Thermal Effects of Heat", icon: "♨️" },
  ],
  3: [
    { name: "Motion", icon: "🚀" },
    { name: "Refraction of Light", icon: "🌈" },
    { name: "Newton's Laws of Motion", icon: "🍎" },
    { name: "Work, Energy and Power", icon: "⚡" },
    { name: "Machines", icon: "⚙️" },
    { name: "Electrostatics II", icon: "🌩️" },
    { name: "Current Electricity", icon: "🔌" },
    { name: "Heating Effect of Electric Current", icon: "🔥" },
    { name: "Quantity of Heat", icon: "🌡️" },
    { name: "Gas Laws", icon: "💨" },
  ],
  4: [
    { name: "Thin Lenses", icon: "🔭" },
    { name: "Uniform Circular Motion", icon: "🌀" },
    { name: "Floating and Sinking (Advanced)", icon: "🌊" },
    { name: "Electrostatics III", icon: "⚡" },
    { name: "Electromagnetic Effects", icon: "🧲" },
    { name: "Cathode Rays and X-rays", icon: "☢️" },
    { name: "Radioactivity", icon: "☢️" },
    { name: "Electronics", icon: "💻" },
    { name: "Waves II", icon: "〰️" },
    { name: "Atomic Structure", icon: "⚛️" },
  ],
};

const TOTAL_QS = 5;

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .app{font-family:'DM Sans',sans-serif;background:#050a14;color:#e2eaf8;min-height:100vh;overflow-x:hidden;position:relative}
  .grid-bg{position:fixed;inset:0;background-image:linear-gradient(rgba(0,229,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.03) 1px,transparent 1px);background-size:48px 48px;pointer-events:none;z-index:0}
  .glow-orb{position:fixed;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(0,229,255,0.07) 0%,transparent 70%);top:-150px;right:-150px;pointer-events:none;z-index:0}

  /* HEADER */
  .hdr{position:sticky;top:0;z-index:100;background:rgba(5,10,20,0.88);backdrop-filter:blur(20px);border-bottom:1px solid #1e2f48;padding:0 1.5rem;display:flex;align-items:center;justify-content:space-between;height:60px}
  .logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;color:#fff}
  .logo span{color:#00e5ff}
  .score-pill{background:#0c1525;border:1px solid #1e2f48;padding:.3rem .9rem;border-radius:20px;font-family:'Space Mono',monospace;font-size:.75rem;color:#00e5ff;font-weight:700}

  /* HOME */
  .home{position:relative;z-index:1;min-height:calc(100vh - 60px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem 1rem;text-align:center}
  .hero-tag{font-family:'Space Mono',monospace;font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:#00e5ff;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.2);padding:.35rem .9rem;border-radius:20px;margin-bottom:1.8rem;display:inline-block}
  .hero-h1{font-family:'Syne',sans-serif;font-size:clamp(2.4rem,6vw,4.5rem);font-weight:800;line-height:1.05;letter-spacing:-.03em;margin-bottom:1.2rem}
  .hero-h1 em{color:#00e5ff;font-style:normal}
  .hero-sub{font-size:1rem;color:#6b8ab0;max-width:500px;margin:0 auto 2.5rem;line-height:1.7}
  .forms-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;max-width:860px;width:100%}
  @media(max-width:650px){.forms-grid{grid-template-columns:1fr 1fr}}
  .form-card{background:#0c1525;border:1px solid #1e2f48;border-radius:14px;padding:1.4rem 1rem;cursor:pointer;transition:all .25s;position:relative;overflow:hidden;text-align:left}
  .form-card:hover{border-color:#00e5ff;transform:translateY(-3px);box-shadow:0 0 20px rgba(0,229,255,0.12)}
  .form-num{font-family:'Syne',sans-serif;font-size:2.2rem;font-weight:800;color:#00e5ff;line-height:1;margin-bottom:.4rem}
  .form-lbl{font-size:.82rem;color:#6b8ab0;margin-bottom:.9rem}
  .form-count{font-family:'Space Mono',monospace;font-size:.65rem;background:rgba(0,229,255,0.08);color:#00e5ff;padding:.2rem .55rem;border-radius:6px;display:inline-block}

  /* TOPICS */
  .page{position:relative;z-index:1;padding:1.5rem;max-width:1050px;margin:0 auto}
  .back-btn{background:transparent;border:1px solid #1e2f48;color:#6b8ab0;padding:.45rem .9rem;border-radius:8px;cursor:pointer;font-family:'Space Mono',monospace;font-size:.7rem;margin-bottom:1.5rem;display:inline-flex;align-items:center;gap:.4rem;transition:all .2s}
  .back-btn:hover{border-color:#00e5ff;color:#00e5ff}
  .pg-title{font-family:'Syne',sans-serif;font-size:1.7rem;font-weight:800;margin-bottom:.4rem}
  .pg-sub{color:#6b8ab0;font-size:.88rem;margin-bottom:1.5rem}
  .topics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:.65rem}
  .topic-btn{background:#0c1525;border:1px solid #1e2f48;border-radius:11px;padding:.9rem 1rem;cursor:pointer;text-align:left;display:flex;align-items:center;gap:.7rem;font-size:.88rem;color:#e2eaf8;transition:all .22s;width:100%}
  .topic-btn:hover{border-color:#ff6b35;transform:translateX(3px);background:#111d30}
  .topic-btn.done{border-color:#22d3a0;background:rgba(34,211,160,0.05)}
  .topic-btn.done .t-name{color:#22d3a0}
  .t-icon{font-size:1.2rem;flex-shrink:0}
  .t-name{font-weight:500;line-height:1.3}

  /* QUIZ */
  .quiz-pg{position:relative;z-index:1;padding:1.5rem;max-width:760px;margin:0 auto}
  .quiz-hdr{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1.5rem;gap:1rem;flex-wrap:wrap}
  .q-topic{font-family:'Syne',sans-serif;font-size:1.25rem;font-weight:800;margin-bottom:.2rem}
  .q-meta{font-family:'Space Mono',monospace;font-size:.72rem;color:#6b8ab0}
  .q-meta b{color:#00e5ff}
  .q-score-box{text-align:right;font-family:'Space Mono',monospace;font-size:.72rem;color:#6b8ab0}
  .q-score-box b{color:#22d3a0}
  .prog-bar{width:100%;height:3px;background:#1e2f48;border-radius:2px;margin-bottom:2rem;overflow:hidden}
  .prog-fill{height:100%;background:linear-gradient(90deg,#00e5ff,#a855f7);border-radius:2px;transition:width .5s ease}
  .q-card{background:#0c1525;border:1px solid #1e2f48;border-radius:18px;padding:1.6rem;animation:slideUp .35s ease}
  @keyframes slideUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
  .q-num-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:.9rem}
  .q-num-lbl{font-family:'Space Mono',monospace;font-size:.65rem;color:#00e5ff;letter-spacing:.1em}
  .diff-badge{font-family:'Space Mono',monospace;font-size:.6rem;padding:.18rem .5rem;border-radius:4px;text-transform:uppercase;letter-spacing:.07em}
  .d-medium{background:rgba(251,191,36,0.15);color:#fbbf24}
  .d-hard{background:rgba(255,77,109,0.15);color:#ff4d6d}
  .d-advanced{background:rgba(168,85,247,0.15);color:#a855f7}
  .q-text{font-size:1rem;line-height:1.75;margin-bottom:1.3rem}
  .opts{display:flex;flex-direction:column;gap:.55rem}
  .opt{background:#111d30;border:1px solid #1e2f48;border-radius:11px;padding:.8rem 1rem;cursor:pointer;text-align:left;display:flex;align-items:center;gap:.65rem;font-size:.9rem;color:#e2eaf8;transition:all .18s;width:100%}
  .opt:hover:not(:disabled){border-color:#00e5ff;background:rgba(0,229,255,0.05)}
  .opt:disabled{cursor:default}
  .opt.selected{border-color:#00e5ff;background:rgba(0,229,255,0.07)}
  .opt.correct{border-color:#22d3a0!important;background:rgba(34,211,160,0.1)!important;color:#22d3a0}
  .opt.wrong{border-color:#ff4d6d!important;background:rgba(255,77,109,0.1)!important;color:#ff4d6d}
  .opt.dim{opacity:.45;border-color:#1e2f48!important;background:#111d30!important}
  .opt-l{width:26px;height:26px;border-radius:7px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-family:'Space Mono',monospace;font-size:.7rem;font-weight:700;background:#1e2f48;color:#6b8ab0;transition:.18s}
  .opt.selected .opt-l{background:#00e5ff;color:#000}
  .opt.correct .opt-l{background:#22d3a0;color:#000}
  .opt.wrong .opt-l{background:#ff4d6d;color:#fff}

  /* EXPLANATION */
  .exp-box{margin-top:1.3rem;background:#111d30;border:1px solid #1e2f48;border-left:3px solid #00e5ff;border-radius:11px;padding:1.2rem;animation:slideUp .3s ease}
  .exp-title{font-family:'Space Mono',monospace;font-size:.65rem;letter-spacing:.1em;color:#00e5ff;margin-bottom:.6rem;text-transform:uppercase}
  .exp-text{font-size:.88rem;line-height:1.8;color:#c8d8f0}

  /* LOADING SKELETON */
  .skel{background:#111d30;border-radius:4px;animation:pulse 1.4s ease infinite}
  .skel-line{height:14px;margin-bottom:.7rem}
  .skel-line.w80{width:80%}
  .skel-line.w60{width:60%}
  @keyframes pulse{0%,100%{opacity:.35}50%{opacity:.8}}

  /* NAV BUTTONS */
  .nav-row{display:flex;gap:.75rem;margin-top:1.3rem;flex-wrap:wrap}
  .btn-p{background:linear-gradient(135deg,#00e5ff,#00b4d8);color:#000;border:none;padding:.7rem 1.6rem;border-radius:9px;font-weight:700;cursor:pointer;font-size:.9rem;transition:all .2s}
  .btn-p:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,229,255,0.22)}
  .btn-p:disabled{opacity:.4;cursor:default;transform:none}
  .btn-s{background:transparent;color:#6b8ab0;border:1px solid #1e2f48;padding:.7rem 1.4rem;border-radius:9px;cursor:pointer;font-size:.9rem;transition:all .2s}
  .btn-s:hover{border-color:#6b8ab0;color:#e2eaf8}

  /* RESULT */
  .result-pg{position:relative;z-index:1;padding:1.5rem;max-width:680px;margin:0 auto;text-align:center}
  .ring-wrap{width:150px;height:150px;border-radius:50%;border:5px solid #1e2f48;display:flex;align-items:center;justify-content:center;margin:1.5rem auto;position:relative}
  .ring-wrap::before{content:'';position:absolute;inset:-5px;border-radius:50%;border:5px solid transparent;border-top-color:#00e5ff;border-right-color:#a855f7;animation:spin 2s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .ring-pct{font-family:'Syne',sans-serif;font-size:2.2rem;font-weight:800}
  .r-grade{font-family:'Syne',sans-serif;font-size:1.6rem;font-weight:800;margin-bottom:.5rem}
  .r-msg{color:#6b8ab0;margin-bottom:1.8rem;line-height:1.6;font-size:.93rem;max-width:440px;margin-left:auto;margin-right:auto}
  .breakdown{background:#0c1525;border:1px solid #1e2f48;border-radius:14px;padding:1.3rem;text-align:left;margin-bottom:1.8rem}
  .bd-row{display:flex;justify-content:space-between;align-items:center;padding:.55rem 0;border-bottom:1px solid #1e2f48;font-size:.88rem}
  .bd-row:last-child{border-bottom:none}
  .bd-lbl{color:#6b8ab0}
  .bd-val{font-family:'Space Mono',monospace;font-weight:700}
  .c-good{color:#22d3a0}
  .c-bad{color:#ff4d6d}
  .c-acc{color:#00e5ff}
`;

async function fetchQuestion(topic, form, qNum) {
  const prompt = `You are an expert physics teacher for Kenyan secondary schools. Generate ONE challenging, conceptually deep multiple-choice question on the topic: "${topic}" for a Form ${form} student.

Requirements:
- Test real understanding and application, not just memorization
- Be genuinely challenging and important for exams
- Make it unique (this is question ${qNum} of 5 on this topic)

Respond ONLY with valid JSON, no markdown, no extra text:
{
  "question": "Full question text",
  "options": ["A. option text", "B. option text", "C. option text", "D. option text"],
  "correct": "A",
  "explanation": "Thorough 4-6 sentence explanation covering the physics principle, relevant formula if any, and why other options are wrong.",
  "difficulty": "medium"
}

difficulty must be one of: medium, hard, advanced`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const raw = data.content.map((b) => b.text || "").join("").replace(/```json|```/g, "").trim();
  return JSON.parse(raw);
}

export default function App() {
  const [screen, setScreen] = useState("home"); // home | topics | quiz | result
  const [currentForm, setCurrentForm] = useState(1);
  const [currentTopic, setCurrentTopic] = useState("");
  const [completedTopics, setCompletedTopics] = useState(new Set());
  const [sessionPts, setSessionPts] = useState(0);

  // Quiz state
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState(null);
  const [qNum, setQNum] = useState(0); // 0-indexed
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [quizPts, setQuizPts] = useState(0);

  const loadQ = useCallback(async (topic, form, num) => {
    setLoading(true);
    setQuestion(null);
    setSelected(null);
    setRevealed(false);
    try {
      const q = await fetchQuestion(topic, form, num + 1);
      setQuestion(q);
    } catch (e) {
      setQuestion({
        question: `Regarding ${topic}: which statement reflects the deepest understanding of the underlying physics principle?`,
        options: [
          "A. The effect is proportional to the applied force",
          "B. Conservation laws govern this phenomenon universally",
          "C. The relationship depends solely on material properties",
          "D. Temperature has no effect on this process",
        ],
        correct: "B",
        explanation: `Conservation laws (energy, momentum, charge) are foundational across all of physics including ${topic}. They allow physicists to predict outcomes in any scenario without memorizing situation-specific formulas. Understanding why conservation principles apply here will help you tackle both exam questions and real-world problems confidently. Options A, C, and D may apply in specific limited cases but are not universally true.`,
        difficulty: "medium",
      });
    }
    setLoading(false);
  }, []);

  const startQuiz = (topic) => {
    setCurrentTopic(topic);
    setQNum(0);
    setCorrect(0);
    setWrong(0);
    setQuizPts(0);
    setSelected(null);
    setRevealed(false);
    setQuestion(null);
    setScreen("quiz");
    loadQ(topic, currentForm, 0);
  };

  const submitAnswer = () => {
    if (selected === null || !question) return;
    const correctIdx = ["A", "B", "C", "D"].indexOf(question.correct);
    const isCorrect = selected === correctIdx;
    setRevealed(true);
    if (isCorrect) {
      setCorrect((c) => c + 1);
      setQuizPts((p) => p + 20);
      setSessionPts((s) => s + 20);
    } else {
      setWrong((w) => w + 1);
    }
  };

  const nextQuestion = () => {
    const next = qNum + 1;
    setQNum(next);
    loadQ(currentTopic, currentForm, next);
  };

  const showResult = () => {
    setCompletedTopics((prev) => new Set([...prev, `F${currentForm}:${currentTopic}`]));
    setScreen("result");
  };

  const retry = () => startQuiz(currentTopic);

  const correctIdx = question ? ["A", "B", "C", "D"].indexOf(question.correct) : -1;
  const pct = Math.round((quizPts / 100) * 100);
  const grade = pct >= 80 ? "Excellent!" : pct >= 60 ? "Good Work" : pct >= 40 ? "Keep Studying" : "Needs Review";
  const gradeColor = pct >= 80 ? "#22d3a0" : pct >= 60 ? "#fbbf24" : pct >= 40 ? "#ff6b35" : "#ff4d6d";
  const msg =
    pct >= 80
      ? "Outstanding! You have a strong grasp of this topic. Challenge yourself with more advanced forms."
      : pct >= 60
      ? "Solid understanding with room to grow. Review the explanations and try again."
      : pct >= 40
      ? "You're building foundational knowledge. Revisit your notes and use the explanations to reinforce understanding."
      : "Don't be discouraged — physics takes practice. Re-read the topic, study the explanations, and try again!";

  const mastery = pct >= 80 ? "Mastered ✓" : pct >= 60 ? "Proficient" : "Developing";
  const masteryColor = pct >= 80 ? "#22d3a0" : pct >= 60 ? "#fbbf24" : "#ff4d6d";

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="grid-bg" />
        <div className="glow-orb" />

        {/* HEADER */}
        <header className="hdr">
          <div className="logo">Phys<span>IQ</span></div>
          <div className="score-pill">{sessionPts} pts</div>
        </header>

        {/* HOME */}
        {screen === "home" && (
          <div className="home">
            <div className="hero-tag">⚛ AI-Powered Physics Mastery</div>
            <h1 className="hero-h1">Master Physics,<br /><em>One Topic</em> at a Time</h1>
            <p className="hero-sub">Deep, challenging questions across all Form 1–4 topics — with expert-level AI explanations. Track your score and conquer every concept.</p>
            <div className="forms-grid">
              {[1, 2, 3, 4].map((f) => (
                <div key={f} className="form-card" onClick={() => { setCurrentForm(f); setScreen("topics"); }}>
                  <div className="form-num">F{f}</div>
                  <div className="form-lbl">Form {f} Physics</div>
                  <div className="form-count">10 Topics</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TOPICS */}
        {screen === "topics" && (
          <div className="page">
            <button className="back-btn" onClick={() => setScreen("home")}>← Back</button>
            <div className="pg-title">Form {currentForm} Physics</div>
            <div className="pg-sub">Choose a topic — 5 AI-generated questions with deep explanations await.</div>
            <div className="topics-grid">
              {TOPICS[currentForm].map((t) => {
                const done = completedTopics.has(`F${currentForm}:${t.name}`);
                return (
                  <button key={t.name} className={`topic-btn ${done ? "done" : ""}`} onClick={() => startQuiz(t.name)}>
                    <span className="t-icon">{t.icon}</span>
                    <span className="t-name">{t.name}{done ? " ✓" : ""}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && (
          <div className="quiz-pg">
            <button className="back-btn" onClick={() => setScreen("topics")}>← Topics</button>
            <div className="quiz-hdr">
              <div>
                <div className="q-topic">{currentTopic}</div>
                <div className="q-meta">Question <b>{qNum + 1}</b> of <b>{TOTAL_QS}</b></div>
              </div>
              <div className="q-score-box">
                Score: <b>{quizPts}</b> / {(qNum) * 20} pts
              </div>
            </div>
            <div className="prog-bar">
              <div className="prog-fill" style={{ width: `${(qNum / TOTAL_QS) * 100}%` }} />
            </div>

            <div className="q-card">
              {loading ? (
                <>
                  <div className="q-num-row"><span className="q-num-lbl">GENERATING QUESTION {qNum + 1}...</span></div>
                  <div className="skel skel-line" style={{ width: "100%", marginBottom: "1rem", height: 18 }} />
                  <div className="skel skel-line w80" />
                  <div className="skel skel-line w60" />
                  <div style={{ marginTop: "1.2rem" }}>
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="skel skel-line" style={{ height: 42, borderRadius: 10, marginBottom: ".55rem" }} />
                    ))}
                  </div>
                </>
              ) : question ? (
                <>
                  <div className="q-num-row">
                    <span className="q-num-lbl">QUESTION {qNum + 1} OF {TOTAL_QS}</span>
                    <span className={`diff-badge d-${question.difficulty || "medium"}`}>{question.difficulty || "medium"}</span>
                  </div>
                  <div className="q-text">{question.question}</div>
                  <div className="opts">
                    {question.options.map((opt, i) => {
                      let cls = "";
                      if (revealed) {
                        if (i === correctIdx) cls = "correct";
                        else if (i === selected) cls = "wrong";
                        else cls = "dim";
                      } else if (i === selected) cls = "selected";
                      return (
                        <button
                          key={i}
                          className={`opt ${cls}`}
                          disabled={revealed}
                          onClick={() => setSelected(i)}
                        >
                          <span className="opt-l">{["A", "B", "C", "D"][i]}</span>
                          <span>{opt.replace(/^[A-D]\.\s*/, "")}</span>
                        </button>
                      );
                    })}
                  </div>
                  {revealed && (
                    <div className="exp-box">
                      <div className="exp-title">📖 Explanation</div>
                      <div className="exp-text">{question.explanation}</div>
                    </div>
                  )}
                </>
              ) : null}
            </div>

            <div className="nav-row">
              {!revealed && (
                <button className="btn-p" disabled={selected === null || loading} onClick={submitAnswer}>
                  Submit Answer
                </button>
              )}
              {revealed && qNum < TOTAL_QS - 1 && (
                <button className="btn-p" onClick={nextQuestion}>Next Question →</button>
              )}
              {revealed && qNum === TOTAL_QS - 1 && (
                <button className="btn-p" onClick={showResult}>See Results 🎯</button>
              )}
              <button className="btn-s" onClick={() => setScreen("topics")}>Exit Quiz</button>
            </div>
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && (
          <div className="result-pg">
            <button className="back-btn" onClick={() => setScreen("topics")}>← Topics</button>
            <div className="ring-wrap">
              <div className="ring-pct">{pct}%</div>
            </div>
            <div className="r-grade" style={{ color: gradeColor }}>{grade}</div>
            <div className="r-msg">{msg}</div>
            <div className="breakdown">
              <div className="bd-row"><span className="bd-lbl">Correct Answers</span><span className="bd-val c-good">{correct} / 5</span></div>
              <div className="bd-row"><span className="bd-lbl">Incorrect Answers</span><span className="bd-val c-bad">{wrong} / 5</span></div>
              <div className="bd-row"><span className="bd-lbl">Score Earned</span><span className="bd-val c-acc">{quizPts} / 100 pts</span></div>
              <div className="bd-row"><span className="bd-lbl">Topic Mastery</span><span className="bd-val" style={{ color: masteryColor }}>{mastery}</span></div>
            </div>
            <div style={{ display: "flex", gap: ".75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-p" onClick={retry}>Retry Topic</button>
              <button className="btn-s" onClick={() => setScreen("topics")}>Choose Another Topic</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
