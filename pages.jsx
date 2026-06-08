// pages.jsx — All page components (updated with timer, localStorage, lesson view, explanations)
const { useState, useEffect, useRef, useCallback } = React;

// ─── SHUFFLE OPTIONS (so correct answer isn't always A) ──────────────────────
function shuffleOptions(q) {
  const pairs = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return { ...q, options: pairs.map(p => p.opt), correct: pairs.findIndex(p => p.isCorrect) };
}

// ─── STATS HELPERS ───────────────────────────────────────────────────────────
function loadStats() {
  try {
    const s = localStorage.getItem('englishAppStats');
    return s ? JSON.parse(s) : { testsCompleted:0, totalScore:0, streak:0, totalTimeMinutes:0, testHistory:[], badges:[] };
  } catch { return { testsCompleted:0, totalScore:0, streak:0, totalTimeMinutes:0, testHistory:[], badges:[] }; }
}
function saveStats(stats) {
  try { localStorage.setItem('englishAppStats', JSON.stringify(stats)); } catch {}
}
function checkBadges(stats, score) {
  const defs = window.BADGES;
  const earned = [];
  const rules = [
    { id:'first-test',    ok: () => stats.testsCompleted === 1 },
    { id:'perfect-score', ok: () => score === 100 },
    { id:'good-score',    ok: () => score >= 90 },
    { id:'consistent',    ok: () => stats.testsCompleted >= 5 },
    { id:'dedicated',     ok: () => stats.testsCompleted >= 10 },
    { id:'master',        ok: () => stats.testsCompleted >= 20 },
    { id:'blitz-queen',   ok: () => stats.testHistory.some(t => t.mode === 'blitz' && t.score >= 70) },
    { id:'perfect-10',    ok: () => stats.testHistory.filter(t => t.score === 100).length >= 10 },
  ];
  rules.forEach(r => {
    if (r.ok() && !stats.badges.some(b => b.id === r.id)) {
      const def = defs.find(d => d.id === r.id);
      if (def) { stats.badges.push(def); earned.push(def); }
    }
  });
  return earned;
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ navigate }) {
  const [modal, setModal]   = useState(null);
  const [pendingLvl, setPend] = useState('basic');

  function openDetail(lvl) { setPend(lvl); setModal('detail'); }
  function openTest(lvl)   { setPend(lvl); setModal('testmode'); }
  function startStudy(lessonId) { navigate('study', { level: pendingLvl, topicId: lessonId }); setModal(null); }
  function startTest(mode)      { navigate('test',  { level: pendingLvl, mode }); setModal(null); }

  const lessons = window.CONTENT[pendingLvl]?.lessons || [];

  return (
    <div className="page-wrap home-page">
      <FloatDecos />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-cat"><KawaiiCat size={150} className="hero-cat-svg" /></div>
        <div className="hero-text">
          <h1 className="hero-title">¡Bienvenida a<br/><span className="hero-title-accent">English Café</span> ☕!</h1>
          <p className="hero-sub">Aprende inglés con lecciones, flashcards y tests divertidos ✨</p>
        </div>
      </section>

      {/* ── Level cards ── */}
      <section className="level-section">
        <h2 className="section-title">Elige tu nivel 🎯</h2>
        <div className="level-grid">
          {/* Basic */}
          <div className="level-card level-basic">
            <div className="level-badge-row">
              <span className="level-badge badge-basic">Level 1</span>
              <span className="level-big-emoji">🌱</span>
            </div>
            <h3 className="level-name">Basic</h3>
            <p className="level-desc">{window.CONTENT.basic.description}</p>
            <div className="level-topics-preview">
              {window.CONTENT.basic.lessons.slice(0,4).map(t => (
                <span key={t.id} className="topic-chip">{t.emoji} {t.name}</span>
              ))}
              <span className="topic-chip chip-more">+{window.CONTENT.basic.lessons.length - 4} más</span>
            </div>
            <div className="level-actions">
              <button className="btn-study-lvl" onClick={() => openDetail('basic')}>📖 Estudiar</button>
              <button className="btn-test-lvl"  onClick={() => openTest('basic')}>📝 Test</button>
            </div>
          </div>

          {/* Intermediate */}
          <div className="level-card level-inter">
            <div className="level-badge-row">
              <span className="level-badge badge-inter">Level 2</span>
              <span className="level-big-emoji">🌟</span>
            </div>
            <h3 className="level-name">Intermediate</h3>
            <p className="level-desc">{window.CONTENT.intermediate.description}</p>
            <div className="level-topics-preview">
              {window.CONTENT.intermediate.lessons.slice(0,3).map(t => (
                <span key={t.id} className="topic-chip topic-chip-cyan">{t.emoji} {t.name}</span>
              ))}
            </div>
            <div className="level-actions">
              <button className="btn-study-lvl btn-study-cyan" onClick={() => openDetail('intermediate')}>📖 Estudiar</button>
              <button className="btn-test-lvl  btn-test-cyan"  onClick={() => openTest('intermediate')}>📝 Test</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Lesson picker modal ── */}
      <Modal show={modal === 'detail'} onClose={() => setModal(null)} wide>
        <h2 className="modal-title">{pendingLvl === 'basic' ? '🌱 Lecciones Basic' : '🌟 Lecciones Intermediate'}</h2>
        <p className="modal-sub">Elige el tema que quieres estudiar hoy</p>
        <div className="modal-topics-grid">
          {lessons.map(t => (
            <button key={t.id} className={`modal-topic-btn color-${t.color}`} onClick={() => startStudy(t.id)}>
              <span className="mtb-emoji">{t.emoji}</span>
              <span className="mtb-name">{t.name}</span>
              <span className="mtb-count">{window.QUESTIONS_BY_LESSON[pendingLvl]?.[t.id]?.length || 0} preguntas</span>
            </button>
          ))}
        </div>
      </Modal>

      {/* ── Test mode modal ── */}
      <Modal show={modal === 'testmode'} onClose={() => setModal(null)}>
        <h2 className="modal-title">🎮 Elige el modo</h2>
        <p className="modal-sub">¿Cuántas preguntas quieres responder?</p>
        <div className="test-mode-grid">
          {[
            { id:'blitz',  icon:'⚡', name:'Blitz',  qs:10, time:'2 min',  color:'yellow' },
            { id:'casual', icon:'😊', name:'Casual', qs:25, time:'5 min',  color:'pink'   },
            { id:'ranked', icon:'👑', name:'Ranked', qs:50, time:'10 min', color:'lavender'},
          ].map(m => (
            <button key={m.id} className={`test-mode-card tmc-${m.color}`} onClick={() => startTest(m.id)}>
              <div className="tmc-icon">{m.icon}</div>
              <div className="tmc-name">{m.name}</div>
              <div className="tmc-qs">{m.qs} preguntas</div>
              <div className="tmc-time">⏱ {m.time}</div>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}

// ─── CONTENTS PAGE ───────────────────────────────────────────────────────────
function ContentsPage({ navigate }) {
  const [activeLevel, setLevel] = useState('basic');
  const lessons = window.CONTENT[activeLevel]?.lessons || [];

  return (
    <div className="page-wrap contents-page">
      <div className="page-header">
        <h1 className="page-title">📚 Contenidos</h1>
        <p className="page-sub">Estudia cada tema paso a paso</p>
      </div>
      <div className="contents-tabs">
        <button className={`ctab ${activeLevel==='basic'?'ctab-active':''}`} onClick={() => setLevel('basic')}>🌱 Basic</button>
        <button className={`ctab ${activeLevel==='intermediate'?'ctab-active':''}`} onClick={() => setLevel('intermediate')}>🌟 Intermediate</button>
      </div>
      <div className="contents-grid">
        {lessons.map((t, i) => {
          const colors = ['pink','yellow','lavender','mint','cyan','pink','yellow','lavender','mint','cyan'];
          const c = colors[i % colors.length];
          const qCount = window.QUESTIONS_BY_LESSON[activeLevel]?.[t.id]?.length || 0;
          return (
            <div key={t.id} className={`content-card cc-${c}`}>
              <div className="cc-emoji">{t.emoji}</div>
              <div className="cc-info">
                <div className="cc-name">{t.name}</div>
                <div className="cc-count">✏️ {qCount} preguntas</div>
              </div>
              <div className="cc-actions">
                <button className="cc-btn cc-btn-study" onClick={() => navigate('study', { level: activeLevel, topicId: t.id })}>Estudiar</button>
                <button className="cc-btn cc-btn-test"  onClick={() => navigate('test',  { level: activeLevel, mode: 'blitz', topicId: t.id })}>Test</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── STUDY PAGE ───────────────────────────────────────────────────────────────
function StudyPage({ level, topicId, navigate }) {
  const lesson    = window.CONTENT[level]?.lessons.find(l => l.id === topicId);
  const [questions] = useState(() =>
    (window.QUESTIONS_BY_LESSON[level]?.[topicId] || []).map(shuffleOptions)
  );
  const [tab,    setTab]    = useState('lesson'); // 'lesson' | 'quiz'
  const [idx,    setIdx]    = useState(0);
  const [chosen, setChosen] = useState(null);
  const [locked, setLocked] = useState(false);
  const [score,  setScore]  = useState(0);
  const [done,   setDone]   = useState(false);

  const q = questions[idx];

  function pick(i) {
    if (locked) return;
    setChosen(i);
    setLocked(true);
    if (i === q.correct) setScore(s => s + 1);
    setTimeout(() => {
      if (idx + 1 >= questions.length) { setDone(true); return; }
      setIdx(n => n + 1);
      setChosen(null);
      setLocked(false);
    }, 1800);
  }

  if (!lesson) return null;

  // ── Finished quiz ──
  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="page-wrap study-finish">
        <FloatDecos />
        <div className="finish-card">
          <KawaiiCat size={100} />
          <h2 className="finish-title">¡Lección completada! 🎉</h2>
          <div className="finish-score">
            <span className="fs-num" style={{ color: pct >= 80 ? 'var(--mint-deep)' : pct >= 60 ? 'var(--yellow-deep)' : 'var(--pink-deep)' }}>{pct}%</span>
          </div>
          <p className="finish-sub">{score} de {questions.length} correctas</p>
          <p className="finish-msg">
            {pct >= 80 ? '¡Excelente! Dominaste este tema 🌟' :
             pct >= 60 ? '¡Buen trabajo! Sigue practicando 💪' :
             '¡Repasa la lección y vuelve a intentarlo 🌱'}
          </p>
          <div className="finish-actions">
            <button className="btn-primary" onClick={() => { setIdx(0); setChosen(null); setLocked(false); setScore(0); setDone(false); setTab('quiz'); }}>🔄 Repetir</button>
            <button className="btn-secondary" onClick={() => navigate('contents')}>📚 Contenidos</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap study-page">
      {/* Header */}
      <div className="study-header">
        <button className="btn-back" onClick={() => navigate('contents')}>← Volver</button>
        <div className="study-title-row">
          <span className="study-topic-emoji">{lesson.emoji}</span>
          <span className="study-topic-name">{lesson.name}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="study-tabs">
        <button className={`stab ${tab==='lesson'?'stab-active':''}`} onClick={() => setTab('lesson')}>📖 Lección</button>
        <button className={`stab ${tab==='quiz'  ?'stab-active':''}`} onClick={() => setTab('quiz')}>✏️ Práctica</button>
      </div>

      {/* ── Lesson content ── */}
      {tab === 'lesson' && (
        <div className="lesson-content-wrap">
          <div className="lesson-content" dangerouslySetInnerHTML={{ __html: lesson.content }} />
          <button className="btn-start-quiz" onClick={() => setTab('quiz')}>
            ✏️ Empezar Práctica →
          </button>
        </div>
      )}

      {/* ── Quiz ── */}
      {tab === 'quiz' && q && (
        <div className="quiz-wrap">
          {/* Progress */}
          <div className="study-prog-wrap full-width">
            <span className="study-prog-text">{idx + 1}/{questions.length}</span>
            <div className="prog-bar"><div className="prog-fill" style={{ width: `${((idx) / questions.length) * 100}%` }}/></div>
          </div>

          {/* Question card */}
          <div className="test-q-card">
            <div className="test-q-num">Pregunta {idx + 1}</div>
            <div className="test-q-text">{q.q}</div>
            {q.hint && (
              <div className="inline-hint">💡 <em>{q.hint}</em></div>
            )}
          </div>

          {/* Options */}
          <div className="test-opts">
            {q.options.map((opt, i) => {
              let cls = 'test-opt';
              if (locked) {
                if (i === q.correct)                           cls += ' opt-correct';
                else if (i === chosen && i !== q.correct)     cls += ' opt-wrong';
                else                                           cls += ' opt-dim';
              }
              return (
                <button key={i} className={cls} onClick={() => pick(i)} disabled={locked}>
                  <span className="opt-letter">{['A','B','C','D'][i]}</span>
                  <span className="opt-text">{opt}</span>
                  {locked && i === q.correct            && <span className="opt-icon">✅</span>}
                  {locked && i === chosen && i !== q.correct && <span className="opt-icon">❌</span>}
                </button>
              );
            })}
          </div>

          {/* Feedback + explanation */}
          {locked && (
            <div className={`test-feedback ${chosen === q.correct ? 'fb-correct' : 'fb-wrong'}`}>
              <span className="fb-icon">{chosen === q.correct ? '🎉' : '💡'}</span>
              <div className="fb-body">
                <span className="fb-msg">{chosen === q.correct ? '¡Correcto! ¡Muy bien!' : 'Respuesta incorrecta'}</span>
                {chosen !== q.correct && q.explanation && (
                  <span className="fb-explanation">{q.explanation}</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── TEST PAGE ────────────────────────────────────────────────────────────────
function TestPage({ level, topicId, mode, navigate }) {
  const timeLimits = { blitz: 120, casual: 300, ranked: 600 };
  const modeCount  = { blitz: 10,  casual: 25,  ranked: 50 };
  const totalQ     = modeCount[mode] || 10;
  const timeLimit  = timeLimits[mode] || 120;

  const pool = topicId
    ? (window.QUESTIONS_BY_LESSON[level]?.[topicId] || [])
    : (window.QUESTIONS_EXPANDED[level] || []);

  const [questions] = useState(() =>
    [...pool].sort(() => Math.random() - .5)
      .slice(0, Math.min(totalQ, pool.length))
      .map(shuffleOptions)
  );
  const [idx,      setIdx]    = useState(0);
  const [answers,  setAnswers] = useState({}); // idx → chosen index
  const [timeLeft, setTime]   = useState(timeLimit);
  const [timeDone, setTimeDone] = useState(false);
  const [hint,     setHint]   = useState(false);
  const timerRef = useRef(null);

  // Countdown
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTime(t => {
        if (t <= 1) { clearInterval(timerRef.current); setTimeDone(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // Auto-finish when time is up
  useEffect(() => {
    if (timeDone) finishTest();
  }, [timeDone]);

  function finishTest() {
    clearInterval(timerRef.current);
    const ans = questions.map((q, i) => ({
      q: q.q, chosen: answers[i] ?? null,
      correct: q.correct, options: q.options,
      ok: answers[i] === q.correct,
      explanation: q.explanation, hint: q.hint
    }));
    navigate('results', { answers: ans, level, mode });
  }

  function pick(i) {
    if (answers[idx] !== undefined) return; // locked after picking
    setAnswers(a => ({ ...a, [idx]: i }));
  }

  function goTo(n) { setIdx(n); setHint(false); }

  const q = questions[idx];
  if (!q) return null;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timePct = (timeLeft / timeLimit) * 100;
  const timerColor = timePct > 50 ? 'var(--mint-deep)' : timePct > 20 ? 'var(--yellow-deep)' : '#E05050';
  const isLocked = answers[idx] !== undefined;
  const chosen   = answers[idx] ?? null;

  return (
    <div className="page-wrap test-page">
      {/* Header */}
      <div className="study-header">
        <button className="btn-back" onClick={() => navigate('home')}>← Salir</button>
        <div className="study-title-row">
          <span className="study-topic-emoji">{mode==='blitz'?'⚡':mode==='casual'?'😊':'👑'}</span>
          <span className="study-topic-name">{mode.charAt(0).toUpperCase()+mode.slice(1)} Mode</span>
        </div>
        {/* Timer */}
        <div className="timer-wrap" style={{ color: timerColor }}>
          <span className="timer-icon">⏱</span>
          <span className="timer-text">{mins}:{secs.toString().padStart(2,'0')}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="test-progress-row">
        <span className="study-prog-text">{idx + 1}/{questions.length}</span>
        <div className="prog-bar flex1"><div className="prog-fill" style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}/></div>
        <span className="answered-count">{Object.keys(answers).length} respondidas</span>
      </div>

      <div className="test-body">
        {/* Hint */}
        <div className="hint-wrap">
          <button className="hint-btn" onClick={() => setHint(h => !h)} title="Pista">💡</button>
          {hint && (
            <div className="hint-popup">
              <button className="hint-close" onClick={() => setHint(false)}>✕</button>
              <p>{q.hint}</p>
            </div>
          )}
        </div>

        {/* Question */}
        <div className="test-q-card">
          <div className="test-q-num">Pregunta {idx + 1}</div>
          <div className="test-q-text">{q.q}</div>
        </div>

        {/* Options */}
        <div className="test-opts">
          {q.options.map((opt, i) => {
            let cls = 'test-opt';
            if (isLocked) {
              if (i === q.correct)                          cls += ' opt-correct';
              else if (i === chosen && i !== q.correct)    cls += ' opt-wrong';
              else                                          cls += ' opt-dim';
            } else if (i === chosen) {
              cls += ' opt-selected';
            }
            return (
              <button key={i} className={cls} onClick={() => pick(i)} disabled={isLocked}>
                <span className="opt-letter">{['A','B','C','D'][i]}</span>
                <span className="opt-text">{opt}</span>
                {isLocked && i === q.correct            && <span className="opt-icon">✅</span>}
                {isLocked && i === chosen && i !== q.correct && <span className="opt-icon">❌</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback after picking */}
        {isLocked && (
          <div className={`test-feedback ${chosen === q.correct ? 'fb-correct' : 'fb-wrong'}`}>
            <span className="fb-icon">{chosen === q.correct ? '🎉' : '💡'}</span>
            <div className="fb-body">
              <span className="fb-msg">{chosen === q.correct ? '¡Correcto! ¡Muy bien!' : `Respuesta correcta: "${q.options[q.correct]}"`}</span>
              {chosen !== q.correct && q.explanation && <span className="fb-explanation">{q.explanation}</span>}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="test-nav">
          <button className="btn-nav-prev" onClick={() => goTo(idx - 1)} disabled={idx === 0}>← Anterior</button>
          {idx < questions.length - 1
            ? <button className="btn-next" onClick={() => goTo(idx + 1)}>Siguiente →</button>
            : <button className="btn-next btn-finish" onClick={finishTest}>🏆 Ver resultados</button>
          }
        </div>

        {/* Question dots navigator */}
        <div className="q-dots">
          {questions.map((_, i) => (
            <button
              key={i}
              className={`q-dot ${i === idx ? 'dot-current' : answers[i] !== undefined ? (answers[i] === questions[i].correct ? 'dot-correct' : 'dot-wrong') : 'dot-empty'}`}
              onClick={() => goTo(i)}
              title={`Pregunta ${i+1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RESULTS PAGE ─────────────────────────────────────────────────────────────
function ResultsPage({ answers, level, mode, navigate }) {
  const total   = answers.length;
  const correct = answers.filter(a => a.ok).length;
  const pct     = total ? Math.round((correct / total) * 100) : 0;
  const [showConf, setConf] = useState(false);
  const [newBadges, setNewBadges] = useState([]);

  useEffect(() => {
    // Save to localStorage
    const stats = loadStats();
    stats.testsCompleted++;
    stats.totalScore += pct;
    stats.totalTimeMinutes += Math.ceil((mode === 'blitz' ? 120 : mode === 'casual' ? 300 : 600) / 60);
    stats.testHistory.push({ date: new Date().toLocaleDateString('es-CL'), level, mode, score: pct, correct, total });
    const earned = checkBadges(stats, pct);
    setNewBadges(earned);
    saveStats(stats);
    if (pct >= 70) setTimeout(() => setConf(true), 300);
  }, []);

  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
  const msg   = pct === 100 ? '¡Perfecto! ¡Eres una genio! 🌟' :
                pct >= 80   ? '¡Excelente! ¡Sigue así! 💖' :
                pct >= 60   ? '¡Buen trabajo! Con más práctica mejorarás 💪' :
                              '¡Sigue practicando! Tú puedes lograrlo 🌱';
  const ringColor = pct >= 80 ? '#2DD4A0' : pct >= 60 ? '#F5C030' : '#E8609A';

  return (
    <div className="page-wrap results-page">
      <FloatDecos />
      <Confetti active={showConf} />

      <div className="results-hero">
        <KawaiiCat size={90} />
        <h1 className="results-title">Resultados 🏆</h1>
      </div>

      {/* New badges toast */}
      {newBadges.length > 0 && (
        <div className="new-badges-row">
          {newBadges.map(b => (
            <div key={b.id} className="new-badge-toast">
              <span>{b.icon}</span><span>¡Nuevo logro: {b.name}!</span>
            </div>
          ))}
        </div>
      )}

      <div className="results-card">
        <div className="score-ring-wrap">
          <ProgressRing percent={pct} size={150} stroke={13} color={ringColor} bg="#F0E4EE"/>
          <div className="score-ring-center">
            <div className="score-pct">{pct}%</div>
            <div className="score-fraction">{correct}/{total}</div>
          </div>
        </div>
        <div className="results-stars">
          {[1,2,3].map(s => <span key={s} className={`result-star ${s<=stars?'star-on':'star-off'}`}>⭐</span>)}
        </div>
        <p className="results-msg">{msg}</p>
        <div className="results-stats-row">
          <div className="rs-stat rs-correct"><span className="rs-num">{correct}</span><span className="rs-lbl">Correctas</span></div>
          <div className="rs-stat rs-wrong"  ><span className="rs-num">{total-correct}</span><span className="rs-lbl">Incorrectas</span></div>
          <div className="rs-stat rs-pct"    ><span className="rs-num">{pct}%</span><span className="rs-lbl">Acierto</span></div>
        </div>
        <div className="results-actions">
          <button className="btn-primary"   onClick={() => navigate('test',  { level, mode })}>🔄 Reintentar</button>
          <button className="btn-secondary" onClick={() => navigate('home')}>🏠 Inicio</button>
        </div>
      </div>

      {/* Detailed review */}
      <div className="results-review">
        <h3 className="review-title">Revisión detallada 📋</h3>
        <div className="review-list">
          {answers.map((a, i) => (
            <div key={i} className={`review-item ${a.ok ? 'ri-ok' : 'ri-bad'}`}>
              <span className="ri-icon">{a.ok ? '✅' : '❌'}</span>
              <div className="ri-content">
                <div className="ri-q">{a.q}</div>
                {!a.ok && <div className="ri-ans">Tu respuesta: <strong>{a.chosen !== null ? a.options[a.chosen] : 'Sin respuesta'}</strong></div>}
                {!a.ok && <div className="ri-correct">Correcta: <strong>{a.options[a.correct]}</strong></div>}
                {!a.ok && a.explanation && <div className="ri-explanation">💡 {a.explanation}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── STATS PAGE ───────────────────────────────────────────────────────────────
function StatsPage() {
  const [stats, setStats] = useState(loadStats);

  const avg = stats.testsCompleted > 0
    ? Math.round(stats.totalScore / stats.testsCompleted)
    : 0;

  const recentHistory = [...(stats.testHistory || [])].reverse().slice(0, 6);

  return (
    <div className="page-wrap stats-page">
      <div className="page-header">
        <h1 className="page-title">📈 Mi Progreso</h1>
        <p className="page-sub">Visualiza tu avance en tiempo real</p>
      </div>

      {/* Metric cards */}
      <div className="metrics-grid">
        {[
          { icon:'📝', value: stats.testsCompleted,           label:'Tests Completados' },
          { icon:'✅', value: avg + '%',                      label:'Promedio de Acierto' },
          { icon:'🔥', value: stats.streak + ' días',         label:'Racha Actual' },
          { icon:'⏱️', value: stats.totalTimeMinutes + ' min',label:'Tiempo Total' },
        ].map((m,i) => (
          <div key={i} className="metric-card">
            <div className="mc-icon">{m.icon}</div>
            <div className="mc-val">{m.value}</div>
            <div className="mc-lbl">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="stats-section">
        <h2 className="stats-sec-title">🏆 Logros</h2>
        <div className="achievements-grid">
          {window.BADGES.map(b => {
            const unlocked = stats.badges?.some(ub => ub.id === b.id);
            return (
              <div key={b.id} className={`achievement ${unlocked ? 'ach-on' : 'ach-off'}`}>
                <div className="ach-icon">{b.icon}</div>
                <div className="ach-name">{b.name}</div>
                <div className="ach-desc">{b.desc}</div>
                {!unlocked && <div className="ach-lock">🔒</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent activity */}
      <div className="stats-section">
        <h2 className="stats-sec-title">📝 Actividad Reciente</h2>
        {recentHistory.length === 0 ? (
          <div className="empty-stats">
            <KawaiiCat size={80}/>
            <p>¡Aún no has completado ningún test!<br/>Ve a <strong>Inicio</strong> y empieza ahora 🌸</p>
          </div>
        ) : (
          <div className="activity-list">
            {recentHistory.map((a, i) => (
              <div key={i} className="activity-row">
                <div className="act-left">
                  <span className="act-dot" style={{ background: a.score>=80?'#2DD4A0':a.score>=60?'#F5C030':'#E8609A' }}/>
                  <div>
                    <div className="act-label">{a.level === 'basic' ? '🌱' : '🌟'} {a.level} · {a.mode}</div>
                    <div className="act-date">{a.date} — {a.correct}/{a.total} correctas</div>
                  </div>
                </div>
                <div className="act-score" style={{ color: a.score>=80?'#2DD4A0':a.score>=60?'#C89000':'#E8609A' }}>
                  {a.score}%
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reset */}
      <div className="stats-section" style={{ textAlign:'center' }}>
        <button className="btn-reset" onClick={() => {
          if (window.confirm('¿Borrar todo el progreso?')) { saveStats({ testsCompleted:0,totalScore:0,streak:0,totalTimeMinutes:0,testHistory:[],badges:[] }); setStats(loadStats()); }
        }}>🗑️ Reiniciar progreso</button>
      </div>
    </div>
  );
}

Object.assign(window, { HomePage, ContentsPage, StudyPage, TestPage, ResultsPage, StatsPage });
