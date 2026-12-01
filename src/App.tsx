import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import confetti from 'canvas-confetti';
import { CheckCircle2, Play, BookOpen, Filter } from 'lucide-react';
import { ALL_PHASES, DISCIPLINES, Phase } from './data/curriculum';
import {
  auth,
  loginWithGoogle,
  logoutUser,
  loadUserProgress,
  saveUserProgress,
  UserProgress,
} from './services/firebase';
import { Header } from './components/Header';
import { PhaseModal } from './components/PhaseModal';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    completedPhases: [],
    xp: 0,
    streak: 1,
    lastUpdated: new Date().toISOString(),
  });
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [activePhase, setActivePhase] = useState<Phase | null>(null);

  useEffect(() => {
    loadUserProgress().then(setProgress);
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      const synced = await loadUserProgress(firebaseUser?.uid);
      setProgress(synced);
    });
    return () => unsub();
  }, []);

  const handleCompletePhase = async (phaseId: number, earnedXp: number) => {
    const alreadyDone = progress.completedPhases.includes(phaseId);
    const updatedCompleted = alreadyDone
      ? progress.completedPhases
      : [...progress.completedPhases, phaseId];
    const updatedProgress: UserProgress = {
      ...progress,
      completedPhases: updatedCompleted,
      xp: progress.xp + (alreadyDone ? 25 : earnedXp),
    };
    setProgress(updatedProgress);
    await saveUserProgress(updatedProgress, user?.uid);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
  };

  const filteredPhases =
    selectedDiscipline === 'all'
      ? ALL_PHASES
      : ALL_PHASES.filter((p) => p.disciplineId === selectedDiscipline);

  const totalQuestions = ALL_PHASES.reduce((acc, p) => acc + p.questionsCount, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header
        user={user}
        xp={progress.xp}
        streak={progress.streak}
        completedCount={progress.completedPhases.length}
        totalPhases={ALL_PHASES.length}
        onLogin={loginWithGoogle}
        onLogout={logoutUser}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Hero Banner */}
        <section className="mb-8 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/80 via-slate-900 to-purple-950/60 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 mb-3">
                {ALL_PHASES.length} Fases Interativas • {totalQuestions.toLocaleString('pt-BR')} Questões Comentadas
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Sua Trilha Completa Rumo à Aprovação
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Estude cada fase com resumos teóricos diretos ao ponto, dicas estratégicas de banca e baterias de questões comentadas. Seu progresso é salvo automaticamente.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                <p className="text-2xl font-extrabold text-indigo-400">6</p>
                <p className="text-xs text-slate-400">Disciplinas</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                <p className="text-2xl font-extrabold text-emerald-400">{totalQuestions}</p>
                <p className="text-xs text-slate-400">Questões</p>
              </div>
            </div>
          </div>
        </section>

        {/* Discipline Filter Pills */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            <span>Filtrar Trilha por Disciplina</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedDiscipline('all')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                selectedDiscipline === 'all'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Todas as Fases ({ALL_PHASES.length})
            </button>
            {DISCIPLINES.map((disc) => (
              <button
                key={disc.id}
                onClick={() => setSelectedDiscipline(disc.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  selectedDiscipline === disc.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {disc.name} ({disc.totalPhases})
              </button>
            ))}
          </div>
        </section>

        {/* Gamified Trail Grid */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhases.map((phase) => {
            const done = progress.completedPhases.includes(phase.id);
            const disc = DISCIPLINES.find((d) => d.id === phase.disciplineId)!;

            return (
              <div
                key={phase.id}
                onClick={() => setActivePhase(phase)}
                className={`group cursor-pointer rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-950/15 hover:border-emerald-400'
                    : 'border-slate-800 bg-slate-900/80 hover:border-indigo-500/60 hover:bg-slate-900'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center rounded-lg bg-gradient-to-r ${disc.color} px-2.5 py-1 text-[11px] font-bold text-white`}
                  >
                    Fase {phase.id} • {phase.disciplineName}
                  </span>
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition">
                      Estudar
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition">
                  {phase.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {phase.summary}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                    Teoria + {phase.examTips.length} Dicas
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-slate-300">
                    <Play className="h-3 w-3 text-emerald-400" />
                    {phase.questionsCount} Questões
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {activePhase && (
        <PhaseModal
          phase={activePhase}
          isCompleted={progress.completedPhases.includes(activePhase.id)}
          onClose={() => setActivePhase(null)}
          onCompletePhase={handleCompletePhase}
        />
      )}
    </div>
  );
}

export default App;
