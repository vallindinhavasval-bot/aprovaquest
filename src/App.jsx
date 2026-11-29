import React, { useState, useEffect } from 'react';
import { STAGES_DATA } from './data/stages';

const STORAGE_KEY = 'qi_aprova_react_state_v1';

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Erro ao ler estado:', e);
    }
    return {
      user: null,
      xp: 0,
      unlockedStage: 1,
      completedStages: [],
      totalAnswered: 0,
      totalCorrect: 0,
      selectedBanca: 'TODAS',
    };
  });

  const [activeTab, setActiveTab] = useState('trilha');
  const [lessonModalStage, setLessonModalStage] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [demoName, setDemoName] = useState('');
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Erro ao salvar estado:', e);
    }
  }, [state]);

  useEffect(() => {
    window.handleGoogleCredentialResponse = (response) => {
      try {
        if (!response || !response.credential) return;
        const base64Url = response.credential.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          window
            .atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        const payload = JSON.parse(jsonPayload);
        setState((prev) => ({
          ...prev,
          user: { name: payload.name, email: payload.email, provider: 'google' },
        }));
        setAuthModalOpen(false);
      } catch (err) {
        alert('Não foi possível validar o login do Google.');
      }
    };
  }, []);

  const level = Math.floor(state.xp / 250) + 1;
  const accuracy =
    state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;

  const startQuiz = (stage) => {
    let pool = [...stage.questions];
    if (state.selectedBanca !== 'TODAS') {
      const filtered = pool.filter((q) => q.banca === state.selectedBanca);
      if (filtered.length > 0) pool = filtered;
    }
    pool.sort(() => Math.random() - 0.5);

    setQuiz({
      stageId: stage.id,
      stageTitle: stage.title,
      questions: pool,
      index: 0,
      score: 0,
      selectedOption: null,
      finished: false,
    });
  };

  const handleSelectOption = (idx) => {
    if (!quiz || quiz.selectedOption !== null) return;
    const currentQ = quiz.questions[quiz.index];
    const isCorrect = idx === currentQ.correct;

    setQuiz((prev) => ({
      ...prev,
      selectedOption: idx,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));

    setState((prev) => ({
      ...prev,
      totalAnswered: prev.totalAnswered + 1,
      totalCorrect: isCorrect ? prev.totalCorrect + 1 : prev.totalCorrect,
      xp: prev.xp + (isCorrect ? 35 : 10),
    }));
  };

  const handleNextQuestion = () => {
    if (!quiz) return;
    if (quiz.index + 1 < quiz.questions.length) {
      setQuiz((prev) => ({
        ...prev,
        index: prev.index + 1,
        selectedOption: null,
      }));
    } else {
      const total = quiz.questions.length;
      const pct = Math.round((quiz.score / total) * 100);
      const passed = pct >= 60;

      if (passed) {
        setState((prev) => {
          const updatedCompleted = prev.completedStages.includes(quiz.stageId)
            ? prev.completedStages
            : [...prev.completedStages, quiz.stageId];
          const nextUnlocked =
            quiz.stageId === prev.unlockedStage && prev.unlockedStage < STAGES_DATA.length
              ? prev.unlockedStage + 1
              : prev.unlockedStage;

          return {
            ...prev,
            completedStages: updatedCompleted,
            unlockedStage: nextUnlocked,
            xp: prev.xp + 100,
          };
        });
      }

      setQuiz((prev) => ({
        ...prev,
        finished: true,
        passed,
        finalAccuracy: pct,
      }));
    }
  };

  const handleDemoLogin = (e) => {
    e.preventDefault();
    if (!demoName.trim()) return;
    setState((prev) => ({
      ...prev,
      user: { name: demoName.trim(), provider: 'local' },
    }));
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, user: null }));
  };

  const handleReset = () => {
    if (window.confirm('Deseja realmente reiniciar todo o seu progresso?')) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#111827]/90 backdrop-blur-md px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-sky-500 flex items-center justify-center font-extrabold text-white shadow-lg shadow-violet-600/30">
              QI
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight">QI APROVA</h1>
              <p className="text-xs text-slate-400">
                Banco de Questões Atualizado • Filtro Inteligente • Sem Repetição
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full bg-[#161f33] border border-slate-800 text-xs font-semibold">
              🏆 Nível {level}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#161f33] border border-slate-800 text-xs font-semibold">
              ⚡ {state.xp} XP
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#161f33] border border-slate-800 text-xs font-semibold">
              🎯 {accuracy}%
            </span>

            {state.user ? (
              <div className="px-3 py-1.5 rounded-full bg-[#161f33] border border-violet-500/40 text-xs font-semibold flex items-center gap-2">
                <span>👤 {state.user.name}</span>
                <button onClick={handleLogout} className="text-rose-400 hover:text-rose-300 font-bold">
                  Sair
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 transition"
              >
                Entrar com Google
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 pb-16">
        <nav className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-3 mb-6">
          {[
            { id: 'trilha', label: '🚀 Trilha de Aprovação' },
            { id: 'resumos', label: '📚 Resumos Detalhados por Assunto' },
            { id: 'desempenho', label: '📊 Meu Desempenho' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'trilha' && (
          <div>
            <div className="bg-[#111827] border border-slate-800/80 rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label htmlFor="bancaFilter" className="text-sm font-semibold text-slate-300">
                  Banca Examinadora:
                </label>
                <select
                  id="bancaFilter"
                  value={state.selectedBanca}
                  onChange={(e) => setState((prev) => ({ ...prev, selectedBanca: e.target.value }))}
                  className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 outline-none focus:border-violet-500"
                >
                  <option value="TODAS">Todas as Bancas</option>
                  <option value="CEBRASPE">CEBRASPE</option>
                  <option value="FGV">FGV</option>
                  <option value="FCC">FCC</option>
                  <option value="VUNESP">VUNESP</option>
                  <option value="IBFC">IBFC</option>
                  <option value="IDECAN">IDECAN</option>
                  <option value="AOCP">AOCP</option>
                </select>
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                ✓ Questões Comentadas • Sem Repetição
              </span>
            </div>

            <div className="text-center text-xs font-bold tracking-wider uppercase text-emerald-400 mb-5">
              🚩 Início da Jornada de Aprovação
            </div>

            <div className="flex flex-col gap-4">
              {STAGES_DATA.map((stage, idx) => {
                const isUnlocked = stage.id <= state.unlockedStage;
                const isCompleted = state.completedStages.includes(stage.id);
                const offsetClass = idx % 2 === 0 ? 'md:mr-8' : 'md:ml-8';

                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl p-5 border transition flex flex-wrap items-center justify-between gap-4 ${offsetClass} ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-[#192238] to-[#131b2e] border-violet-500/40 hover:border-violet-500'
                        : 'bg-[#161f33]/70 border-slate-800/70 opacity-85'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-lg shrink-0 ${
                          isUnlocked
                            ? 'bg-gradient-to-br from-purple-500 to-violet-700 text-white shadow-md shadow-purple-600/30'
                            : 'bg-slate-800 text-slate-500'
                        }`}
                      >
                        {stage.id}
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-0.5">
                          {isCompleted
                            ? '✅ Concluída'
                            : isUnlocked
                            ? '🔓 Liberada'
                            : '🔒 Bloqueada'}{' '}
                          • Etapa {stage.id}
                        </div>
                        <h3 className="text-lg font-bold text-white">{stage.title}</h3>
                        <p className="text-sm text-slate-400">{stage.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <button
                        onClick={() => setLessonModalStage(stage)}
                        className="px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-slate-800 border border-slate-700 text-sm font-semibold transition"
                      >
                        📖 Resumo
                      </button>
                      <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-slate-800 text-xs font-semibold text-slate-300">
                        {stage.difficulty}
                      </span>
                      {isUnlocked ? (
                        <button
                          onClick={() => startQuiz(stage)}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-sm font-bold shadow-md shadow-violet-600/30 transition"
                        >
                          Jogar ❯
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-4 py-2 rounded-xl bg-slate-800/70 text-slate-500 text-sm font-semibold cursor-not-allowed"
                        >
                          Bloqueada
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'resumos' && (
          <div className="flex flex-col gap-6">
            {STAGES_DATA.map((stage) => (
              <article
                key={stage.id}
                className="bg-[#111827] border border-slate-800 rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-violet-500/15 text-violet-300">
                      Módulo {stage.id} • {stage.difficulty}
                    </span>
                    <h3 className="text-xl font-bold mt-2">{stage.title}</h3>
                  </div>
                  <button
                    onClick={() => startQuiz(stage)}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold transition"
                  >
                    Resolver Questões ❯
                  </button>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-bold text-sky-400 mb-1">📌 Conceito Fundamental</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{stage.lesson.conceito}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-bold text-sky-400 mb-1.5">📘 Explicação Completa</h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
                    {stage.lesson.desenvolvimento.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-xl p-4">
                  <strong className="block text-sm text-emerald-400 mb-1">💡 Dica de Prova:</strong>
                  <p className="text-sm text-slate-200">{stage.lesson.dica}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'desempenho' && (
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-1">Painel de Evolução</h2>
            <p className="text-sm text-slate-400 mb-6">
              Acompanhe suas métricas gerais de estudo e evolução nas etapas.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#161f33] border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Questões Respondidas</span>
                <div className="text-2xl font-extrabold text-sky-400 mt-1">{state.totalAnswered}</div>
              </div>
              <div className="bg-[#161f33] border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Acertos Totais</span>
                <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                  {state.totalCorrect}
                </div>
              </div>
              <div className="bg-[#161f33] border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Etapas Concluídas</span>
                <div className="text-2xl font-extrabold text-violet-400 mt-1">
                  {state.completedStages.length} / {STAGES_DATA.length}
                </div>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold transition"
            >
              Reiniciar Progresso
            </button>
          </div>
        )}
      </main>

      {lessonModalStage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-violet-500/40 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              onClick={() => setLessonModalStage(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-violet-500/15 text-violet-300">
              Resumo Detalhado • Etapa {lessonModalStage.id}
            </span>
            <h2 className="text-xl font-bold mt-2 mb-4">{lessonModalStage.title}</h2>
            <p className="text-sm text-slate-300 mb-4">{lessonModalStage.lesson.conceito}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 mb-4">
              {lessonModalStage.lesson.desenvolvimento.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div className="bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-xl p-4 mb-6">
              <strong className="block text-sm text-emerald-400 mb-1">💡 Dica de Prova:</strong>
              <p className="text-sm text-slate-200">{lessonModalStage.lesson.dica}</p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setLessonModalStage(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-sm font-semibold"
              >
                Fechar
              </button>
              {lessonModalStage.id <= state.unlockedStage && (
                <button
                  onClick={() => {
                    const st = lessonModalStage;
                    setLessonModalStage(null);
                    startQuiz(st);
                  }}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold"
                >
                  Jogar Agora ❯
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {quiz && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-violet-500/40 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              onClick={() => setQuiz(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white"
            >
              ✕
            </button>

            {!quiz.finished ? (
              <div>
                <div className="text-xs font-bold uppercase text-purple-300 mb-2">
                  Etapa {quiz.stageId} • {quiz.stageTitle}
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all"
                    style={{ width: `${Math.round((quiz.index / quiz.questions.length) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
                  <span>
                    Questão {quiz.index + 1} de {quiz.questions.length}
                  </span>
                  <span>Banca: {quiz.questions[quiz.index].banca}</span>
                </div>
                <p className="text-base font-semibold text-white mb-4 leading-relaxed">
                  {quiz.questions[quiz.index].text}
                </p>

                <div className="space-y-2.5">
                  {quiz.questions[quiz.index].options.map((opt, idx) => {
                    const letters = ['A', 'B', 'C', 'D'];
                    const isAnswered = quiz.selectedOption !== null;
                    const isCorrectOpt = idx === quiz.questions[quiz.index].correct;
                    const isChosenWrong = idx === quiz.selectedOption && !isCorrectOpt;

                    let btnStyle = 'bg-[#161f33] border-slate-800 hover:border-violet-500';
                    if (isAnswered && isCorrectOpt) {
                      btnStyle = 'bg-emerald-500/15 border-emerald-500';
                    } else if (isAnswered && isChosenWrong) {
                      btnStyle = 'bg-rose-500/15 border-rose-500';
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex gap-3 ${btnStyle}`}
                      >
                        <strong className="text-violet-400">{letters[idx]})</strong>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quiz.selectedOption !== null && (
                  <div className="mt-5 bg-[#090d16] border border-slate-800 rounded-xl p-4">
                    <div className="font-bold text-sm mb-1.5">
                      {quiz.selectedOption === quiz.questions[quiz.index].correct ? (
                        <span className="text-emerald-400">✅ Resposta Correta! (+35 XP)</span>
                      ) : (
                        <span className="text-rose-400">❌ Resposta Incorreta (+10 XP)</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-300 mb-3">
                      <strong>Gabarito Comentado:</strong> {quiz.questions[quiz.index].explanation}
                    </p>
                    <div className="bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-lg p-3 mb-4">
                      <strong className="block text-xs text-emerald-400 mb-0.5">💡 Dica:</strong>
                      <span className="text-xs text-slate-200">
                        {quiz.questions[quiz.index].dica}
                      </span>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleNextQuestion}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold"
                      >
                        {quiz.index + 1 < quiz.questions.length
                          ? 'Próxima Questão ❯'
                          : 'Finalizar Bateria 🏆'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="text-5xl mb-3">{quiz.passed ? '🏆' : '📚'}</div>
                <h2 className="text-2xl font-bold mb-2">
                  {quiz.passed ? 'Etapa Concluída!' : 'Continue Praticando!'}
                </h2>
                <p className="text-sm text-slate-400 mb-5">
                  Você acertou <strong>{quiz.score}</strong> de{' '}
                  <strong>{quiz.questions.length}</strong> questões ({quiz.finalAccuracy}%).
                </p>
                <div className="bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-xl p-4 text-left max-w-md mx-auto mb-6">
                  <strong className="block text-sm text-emerald-400 mb-1">💡 Dica:</strong>
                  <p className="text-xs text-slate-200">
                    {quiz.passed
                      ? 'Parabéns! A próxima etapa da trilha foi desbloqueada.'
                      : 'Alcance pelo menos 60% de acerto para avançar. Revise o Resumo da etapa e tente novamente.'}
                  </p>
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setQuiz(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-sm font-semibold"
                  >
                    Voltar à Trilha
                  </button>
                  <button
                    onClick={() =>
                      startQuiz(STAGES_DATA.find((s) => s.id === quiz.stageId))
                    }
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold"
                  >
                    Refazer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-violet-500/40 rounded-2xl max-w-md w-full p-6 relative text-center">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white"
            >
              ✕
            </button>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-sky-500 flex items-center justify-center font-extrabold text-white mx-auto mb-3">
              QI
            </div>
            <h3 className="text-lg font-bold mb-1">Entrar na Plataforma</h3>
            <p className="text-xs text-slate-400 mb-5">
              Conecte sua Conta Google ou crie um perfil local para salvar seu progresso.
            </p>

            <div
              id="g_id_onload"
              data-client_id="SEU_GOOGLE_CLIENT_ID_AQUI.apps.googleusercontent.com"
              data-callback="handleGoogleCredentialResponse"
              data-auto_prompt="false"
            />
            <div
              className="g_id_signin flex justify-center mb-5"
              data-type="standard"
              data-size="large"
              data-theme="outline"
              data-text="sign_in_with"
            />

            <form onSubmit={handleDemoLogin} className="border-t border-slate-800 pt-4 text-left">
              <label className="block text-xs text-slate-400 mb-1.5">
                Ou entre com seu nome (Modo Local):
              </label>
              <input
                type="text"
                value={demoName}
                onChange={(e) => setDemoName(e.target.value)}
                placeholder="Ex: Ana Paula"
                className="w-full px-3 py-2 rounded-xl bg-[#161f33] border border-slate-700 text-sm text-white mb-3 outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold transition"
              >
                Continuar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
