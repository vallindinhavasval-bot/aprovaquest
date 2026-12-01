import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Award,
  Sparkles,
  Play,
  Heart,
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
  topicLabel?: string;
  questions: Question[];
  onClose: () => void;
  onRecordAnswer: (question: Question, isCorrect: boolean) => void;
  onFinishSession: (earnedXp: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  title,
  subtitle,
  topicLabel,
  questions,
  onClose,
  onRecordAnswer,
  onFinishSession,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const [lives, setLives] = useState(3);
  const [seconds, setSeconds] = useState(16);
  const [done, setDone] = useState(false);

  const current = questions[idx];

  useEffect(() => {
    if (done || selected !== null) return;
    const t = setInterval(() => {
      setSeconds((s) => (s > 0 ? s + 1 : 16));
    }, 1000);
    return () => clearInterval(t);
  }, [idx, selected, done]);

  const handleChoose = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    const isCorrect = optIndex === current.correctIndex;
    if (isCorrect) {
      setHits((h) => h + 1);
      soundFX.playSuccess();
    } else {
      setLives((l) => Math.max(0, l - 1));
      soundFX.playError();
    }
    onRecordAnswer(current, isCorrect);
  };

  const handleNext = () => {
    soundFX.playClick();
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setSeconds(16);
    } else {
      setDone(true);
      const earned = Math.max(50, hits * 25);
      onFinishSession(earned);
    }
  };

  if (!current) return null;

  const pctProgress = Math.round(((idx + 1) / questions.length) * 100);
  const boardShort = current.board.split(' ')[0];

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#050811] text-slate-100">
      {/* Top Quiz Bar matching screenshot 3 */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-[#050811]/95 px-6 py-4 backdrop-blur-md">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar</span>
        </button>

        <div className="flex flex-1 max-w-md flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-200">
              Questão {idx + 1} de {questions.length}
            </span>
            <span className="text-amber-400">{boardShort}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${pctProgress}%`,
                background: 'linear-gradient(90deg, #6366F1 0%, #EC4899 55%, #F59E0B 100%)',
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((hIdx) => (
              <Heart
                key={hIdx}
                className={`h-4 w-4 ${
                  hIdx < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="rounded-lg border border-slate-800 bg-[#0d1222] px-2.5 py-1 text-xs font-bold text-slate-200">
            {seconds}s
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-8">
        {done ? (
          <div className="mx-auto flex w-full max-w-xl flex-col items-center rounded-2xl border border-slate-800 bg-[#0d1222] p-8 text-center shadow-[0_14px_38px_rgba(0,0,0,0.6)]">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/15 text-amber-400">
              <Award className="h-9 w-9" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {title} • {subtitle}
            </p>
            <h4 className="mt-1 text-2xl font-black text-white">Etapa Concluída!</h4>
            <p className="mt-2 text-sm text-slate-300">
              Você acertou <strong className="text-emerald-400">{hits}</strong> de{' '}
              <strong>{questions.length}</strong> questões e ganhou{' '}
              <strong className="text-amber-400">+{Math.max(50, hits * 25)} XP</strong>!
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-violet-600/30"
            >
              Continuar na Trilha
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Badges: Banca + Assunto */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg border border-amber-500/40 bg-amber-950/35 px-3 py-1 text-xs font-bold text-amber-300">
                Banca: {boardShort}
              </span>
              {topicLabel && (
                <span className="rounded-lg border border-slate-800 bg-[#0d1222] px-3 py-1 text-xs font-semibold text-slate-300">
                  {topicLabel}
                </span>
              )}
            </div>

            {/* Question Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-[#0b101e] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
              <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">
                {current.statement}
              </p>
            </div>

            {/* Options A, B, C, D */}
            <div className="space-y-3">
              {current.options.map((opt, oIdx) => {
                const answered = selected !== null;
                const correct = oIdx === current.correctIndex;
                const chosen = oIdx === selected;

                let cardCls =
                  'border-slate-800/90 bg-[#0b101e] text-slate-200 hover:border-slate-700 hover:bg-[#10172b]';
                let badgeCls = 'border-slate-700 bg-[#12192e] text-slate-300';

                if (answered) {
                  if (correct) {
                    cardCls = 'border-emerald-500 bg-emerald-500/15 text-emerald-100';
                    badgeCls = 'border-emerald-400 bg-emerald-500/20 text-emerald-300';
                  } else if (chosen) {
                    cardCls = 'border-rose-500 bg-rose-500/15 text-rose-100';
                    badgeCls = 'border-rose-400 bg-rose-500/20 text-rose-300';
                  } else {
                    cardCls = 'border-slate-800/50 bg-[#090d19]/60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleChoose(oIdx)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left text-xs sm:text-sm transition ${cardCls}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold ${badgeCls}`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span>{opt}</span>
                    </div>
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
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-600/25"
                >
                  <span>{idx + 1 < questions.length ? 'Próxima Questão' : 'Finalizar Etapa'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </main>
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
        Avance etapa por etapa de cima para baixo, estude resumos completos e resolva 15 questões comentadas por fase das maiores bancas do país.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-xs font-bold text-white shadow-lg shadow-violet-600/30"
      >
        Continuar
      </button>
    </div>
  </div>
);
