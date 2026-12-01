import React, { useState } from 'react';
import { X, BookOpen, Lightbulb, HelpCircle, CheckCircle2, XCircle, Award, ArrowRight } from 'lucide-react';
import { Phase } from '../data/curriculum';

interface PhaseModalProps {
  phase: Phase;
  isCompleted: boolean;
  onClose: () => void;
  onCompletePhase: (phaseId: number, earnedXp: number) => void;
}

export const PhaseModal: React.FC<PhaseModalProps> = ({
  phase,
  isCompleted,
  onClose,
  onCompletePhase,
}) => {
  const [activeTab, setActiveTab] = useState<'teoria' | 'quiz'>('teoria');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const question = phase.questions[currentIdx];

  const handleAnswer = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < phase.questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      const earnedXp = Math.max(50, score * 15);
      onCompletePhase(phase.id, earnedXp);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Fase {phase.id} • {phase.disciplineName}
            </span>
            <h2 className="text-lg font-bold text-white">{phase.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6">
          <button
            onClick={() => setActiveTab('teoria')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === 'teoria'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Resumo Teórico & Dicas</span>
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === 'quiz'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Questões Comentadas ({phase.questions.length})</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'teoria' ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">
                  Síntese Direta ao Ponto
                </h3>
                <p className="leading-relaxed text-slate-200">{phase.summary}</p>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
                <div className="mb-3 flex items-center gap-2 text-amber-300">
                  <Lightbulb className="h-5 w-5" />
                  <h3 className="text-sm font-bold uppercase tracking-wide">
                    Dicas Estratégicas de Prova
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-amber-100/90">
                  {phase.examTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveTab('quiz')}
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-500 transition"
                >
                  <span>Praticar {phase.questions.length} Questões Comentadas</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : quizFinished ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                <Award className="h-9 w-9" />
              </div>
              <h3 className="text-2xl font-extrabold text-white">Fase Concluída!</h3>
              <p className="mt-2 text-slate-300">
                Você acertou <strong className="text-emerald-400">{score}</strong> de{' '}
                <strong>{phase.questions.length}</strong> questões desta etapa.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    setCurrentIdx(0);
                    setSelectedOption(null);
                    setScore(0);
                    setQuizFinished(false);
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700"
                >
                  Refazer Questões
                </button>
                <button
                  onClick={onClose}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
                >
                  Voltar para a Trilha
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                <span>
                  Questão {currentIdx + 1} de {phase.questions.length}
                </span>
                <span className="rounded bg-slate-800 px-2.5 py-1 text-indigo-300">
                  Banca: {question.boardTag}
                </span>
              </div>

              <p className="text-base font-medium leading-relaxed text-white">
                {question.statement}
              </p>

              <div className="space-y-2.5">
                {question.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === question.correctIndex;
                  const isSelected = idx === selectedOption;

                  let style =
                    'border-slate-800 bg-slate-950/60 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-800/80';
                  if (isAnswered) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                    } else if (isSelected) {
                      style = 'border-rose-500 bg-rose-500/15 text-rose-200';
                    } else {
                      style = 'border-slate-800/60 bg-slate-950/30 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleAnswer(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm transition ${style}`}
                    >
                      <span>
                        <strong className="mr-2">{String.fromCharCode(65 + idx)})</strong>
                        {opt}
                      </span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 text-sm text-indigo-100">
                  <p className="font-bold text-indigo-300 mb-1">Gabarito Comentado:</p>
                  <p>{question.explanation}</p>
                </div>
              )}

              {selectedOption !== null && (
                <div className="flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-500"
                  >
                    <span>
                      {currentIdx + 1 < phase.questions.length
                        ? 'Próxima Questão'
                        : isCompleted
                        ? 'Concluir Revisão'
                        : 'Finalizar Fase & Ganhar XP'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
