import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Award,
  Sparkles,
  Play,
} from 'lucide-react';
import { Question, Stage } from '../data/curriculum';
import { soundFX } from '../services/sound';

interface SummaryModalProps {
  stage: Stage;
  disciplineName: string;
  onClose: () => void;
  onPlayStage?: () => void;
  canPlay: boolean;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({
  stage,
  disciplineName,
  onClose,
  onPlayStage,
  canPlay,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#121624] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400">
              {disciplineName} • Etapa {stage.number}
            </span>
            <h3 className="text-lg font-extrabold text-white">{stage.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="rounded-xl border border-slate-800 bg-[#0b0e17] p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <BookOpen className="h-4 w-4" />
              <span>Resumo Teórico Direto ao Ponto</span>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
              {stage.summaryContent.map((paragraph, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                  <span>{paragraph}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Lightbulb className="h-4 w-4" />
              <span>Dicas Estratégicas de Banca</span>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-amber-100/90">
              {stage.examTips.map((tip, i) => (
                <li key={i}>• {tip}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-800 bg-[#0d111d] px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
          >
            Fechar
          </button>
          {canPlay && onPlayStage && (
            <button
              onClick={() => {
                soundFX.playClick();
                onPlayStage();
              }}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-600/25 hover:opacity-95"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Jogar Etapa {stage.number}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface QuizModalProps {
  title: string;
  subtitle: string;
  questions: Question[];
  onClose: () => void;
  onRecordAnswer: (question: Question, isCorrect: boolean) => void;
  onFinishSession: (earnedXp: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  title,
  subtitle,
  questions,
  onClose,
  onRecordAnswer,
  onFinishSession,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);

  const current = questions[idx];

  const handleChoose = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    const isCorrect = optIndex === current.correctIndex;
    if (isCorrect) {
      setHits((h) => h + 1);
      soundFX.playSuccess();
    } else {
      soundFX.playError();
    }
    onRecordAnswer(current, isCorrect);
  };

  const handleNext = () => {
    soundFX.playClick();
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setDone(true);
      const earned = Math.max(50, hits * 25);
      onFinishSession(earned);
    }
  };

  if (!current) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#121624] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {subtitle}
            </span>
            <h3 className="text-base font-extrabold text-white">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {done ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/15 text-amber-400">
                <Award className="h-9 w-9" />
              </div>
              <h4 className="text-2xl font-black text-white">Desafio Concluído!</h4>
              <p className="mt-2 text-sm text-slate-300">
                Você acertou <strong className="text-emerald-400">{hits}</strong> de{' '}
                <strong>{questions.length}</strong> questões e ganhou{' '}
                <strong className="text-amber-400">+{Math.max(50, hits * 25)} XP</strong>!
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-violet-600/30"
              >
                Continuar na Trilha
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">
                  Questão {idx + 1} de {questions.length}
                </span>
                <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-bold text-violet-300">
                  Banca: {current.board}
                </span>
              </div>

              <p className="text-sm font-medium leading-relaxed text-white sm:text-base">
                {current.statement}
              </p>

              <div className="space-y-2.5">
                {current.options.map((opt, oIdx) => {
                  const answered = selected !== null;
                  const correct = oIdx === current.correctIndex;
                  const chosen = oIdx === selected;

                  let cls =
                    'border-slate-800 bg-[#0b0e17] text-slate-200 hover:border-violet-500/60';
                  if (answered) {
                    if (correct) {
                      cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                    } else if (chosen) {
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-200';
                    } else {
                      cls = 'border-slate-800/50 bg-[#0b0e17]/40 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={answered}
                      onClick={() => handleChoose(oIdx)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-xs sm:text-sm transition ${cls}`}
                    >
                      <span>
                        <strong className="mr-2 text-violet-400">
                          {String.fromCharCode(65 + oIdx)})
                        </strong>
                        {opt}
                      </span>
                      {answered && correct && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      )}
                      {answered && chosen && !correct && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 text-xs leading-relaxed text-indigo-100">
                  <p className="mb-1 font-bold text-indigo-300">Comentário do Professor:</p>
                  <p>{current.explanation}</p>
                </div>
              )}

              {selected !== null && (
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <span>{idx + 1 < questions.length ? 'Próxima Questão' : 'Finalizar Etapa'}</span>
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

export const IntroModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
    <div className="w-full max-w-lg rounded-2xl border border-violet-500/30 bg-[#121624] p-6 text-center shadow-2xl">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30">
        <Sparkles className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-black text-white">Bem-vindo ao QI APROVA</h3>
      <p className="mt-2 text-xs leading-relaxed text-slate-300">
        Escolha uma das 6 disciplinas, filtre entre as <strong>11 bancas examinadoras</strong> (1.320 questões sem repetição) e avance pelas <strong>10 etapas</strong> de cada trilha até conquistar a aprovação!
      </p>
      <div className="mt-5 grid grid-cols-3 gap-2 text-left text-[11px]">
        <div className="rounded-xl border border-slate-800 bg-[#0b0e17] p-3">
          <p className="font-bold text-violet-400">1. Resumo</p>
          <p className="mt-1 text-slate-400">Revise a teoria essencial antes de jogar.</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b0e17] p-3">
          <p className="font-bold text-amber-400">2. Jogar</p>
          <p className="mt-1 text-slate-400">Resolva questões da banca escolhida e ganhe XP.</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b0e17] p-3">
          <p className="font-bold text-emerald-400">3. Desbloquear</p>
          <p className="mt-1 text-slate-400">Vença cada etapa para liberar a próxima fase.</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-xs font-bold text-white shadow-lg shadow-violet-600/30"
      >
        Começar Minha Jornada
      </button>
    </div>
  </div>
);
