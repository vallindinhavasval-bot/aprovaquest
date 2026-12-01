import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Award,
  Play,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  FileCheck2,
  Crown,
  SkipForward,
} from 'lucide-react';
import { DetailedTopic, Question, Stage } from '../data/curriculum';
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
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);
  const topics: DetailedTopic[] = stage.detailedTopics || [];
  const activeTopic = topics[selectedTopicIndex] || topics[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#121624] shadow-2xl">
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
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
                <BookOpen className="h-4 w-4" />
                <span>Clique em um assunto para abrir a explicação detalhada</span>
              </div>
              <span className="text-[11px] text-slate-400">{topics.length} assuntos</span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {topics.map((item, idx) => {
                const isSelected = idx === selectedTopicIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedTopicIndex(idx);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                      isSelected
                        ? 'border-violet-400 bg-violet-600/20 text-white shadow-sm'
                        : 'border-slate-800 bg-[#121624] text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="truncate pr-2">{item.topic}</span>
                    {isSelected ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-violet-300" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {activeTopic && (
              <div className="mt-4 space-y-3 rounded-xl border border-violet-500/30 bg-[#13192c] p-4">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                  <h4 className="text-sm font-extrabold text-white">{activeTopic.topic}</h4>
                  <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-300">
                    Explicação Aprofundada
                  </span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  {activeTopic.summary}
                </p>

                <div className="rounded-lg border border-sky-500/25 bg-sky-500/10 p-3 text-xs leading-relaxed text-sky-100">
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-sky-300">
                    <FileCheck2 className="h-3.5 w-3.5" />
                    <span>Diretriz / Regra / Fórmula</span>
                  </div>
                  <p>{activeTopic.formulaOrRule}</p>
                </div>

                <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-100">
                  <div className="mb-1 font-bold text-emerald-300">Exemplo Aplicado em Prova</div>
                  <p>{activeTopic.example}</p>
                </div>

                <div className="rounded-lg border border-rose-500/25 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-100">
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>Atenção à Pegadinha</span>
                  </div>
                  <p>{activeTopic.trap}</p>
                </div>
              </div>
            )}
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

export const IntroModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [progress, setProgress] = useState<number>(100);

  useEffect(() => {
    setProgress(25);
    const t1 = setTimeout(() => setProgress(65), 140);
    const t2 = setTimeout(() => setProgress(100), 280);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070b14] text-slate-100"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    >
      {/* Top right ENTRAR AGORA button */}
      <div className="flex justify-end p-5">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onClose();
          }}
          className="flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#121829]/90 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-200 hover:border-violet-400 hover:text-white transition"
        >
          <span>ENTRAR AGORA</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Splash Content */}
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-6 text-center">
        {/* Shield Emblem */}
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-amber-500/70 bg-gradient-to-b from-[#16203a] to-[#0e1526] shadow-[0_0_45px_rgba(99,102,241,0.35)]">
          <div className="flex flex-col items-center">
            <Crown className="mb-0.5 h-4 w-4 text-amber-400" />
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-300 bg-clip-text text-3xl font-black tracking-tight text-transparent">
              Qi
            </span>
          </div>
        </div>

        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
          <Crown className="h-3.5 w-3.5 text-amber-400" />
          <span>SUA JORNADA RUMO À APROVAÇÃO</span>
        </div>

        {/* Brand Title */}
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
          QI{' '}
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-sky-400 bg-clip-text text-transparent">
            APROVA
          </span>
        </h1>

        <p className="mt-3 text-base font-extrabold text-white sm:text-lg">
          Domine a banca. Vença o desafio. Conquiste sua vaga.
        </p>

        <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-slate-400">
          Avance etapa por etapa de cima para baixo, estude resumos completos e resolva questões comentadas das maiores bancas do país.
        </p>

        {/* Loading Progress Bar */}
        <div className="mt-10 w-full max-w-md">
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
            <span className="text-slate-400">PRONTO PARA CONQUISTAR SUA VAGA.</span>
            <span className="text-amber-400">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-amber-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="h-10" />
    </div>
  );
};
