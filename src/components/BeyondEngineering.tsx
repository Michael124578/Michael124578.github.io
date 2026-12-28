import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Users, Globe2, Trophy, RotateCcw, CheckCircle2, ChevronRight } from 'lucide-react';
import { EXTRACURRICULARS } from '../data/portfolioData';

interface ChessPuzzle {
  id: number;
  name: string;
  prompt: string;
  solutionText: string;
  targetRow: number;
  targetCol: number;
  moverPiece: string;
  moverStart: [number, number];
  staticPieces: { row: number; col: number; piece: string; isWhite?: boolean }[];
}

const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: 1,
    name: 'Back-Rank Mate',
    prompt: 'White to move: Click e8 to deliver back-rank mate!',
    solutionText: 'Re8# — Classic Back-Rank Checkmate!',
    targetRow: 0,
    targetCol: 0,
    moverPiece: '♖',
    moverStart: [3, 0],
    staticPieces: [
      { row: 0, col: 2, piece: '♚' },
      { row: 1, col: 1, piece: '♟' },
      { row: 1, col: 2, piece: '♟' },
      { row: 1, col: 3, piece: '♟' },
    ],
  },
  {
    id: 2,
    name: 'Queen Kiss Mate',
    prompt: 'White to move: Click g7 for a supported Queen checkmate!',
    solutionText: 'Qg7# — Supported Queen Kiss Checkmate!',
    targetRow: 1,
    targetCol: 2,
    moverPiece: '♕',
    moverStart: [3, 2],
    staticPieces: [
      { row: 0, col: 2, piece: '♚' },
      { row: 0, col: 1, piece: '♜' },
      { row: 2, col: 1, piece: '♗', isWhite: true },
    ],
  },
  {
    id: 3,
    name: 'Smothered Knight',
    prompt: 'White to move: Click f7 to unleash a smothered Knight mate!',
    solutionText: 'Nf7# — Pure Smothered Checkmate!',
    targetRow: 1,
    targetCol: 1,
    moverPiece: '♘',
    moverStart: [3, 2],
    staticPieces: [
      { row: 0, col: 3, piece: '♚' },
      { row: 0, col: 2, piece: '♜' },
      { row: 1, col: 2, piece: '♟' },
      { row: 1, col: 3, piece: '♟' },
    ],
  },
];

function MiniChessTactic() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const puzzle = CHESS_PUZZLES[puzzleIdx];
  const files = ['e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5'];

  const handleSquareClick = (row: number, col: number) => {
    if (solved) return;
    if (row === puzzle.targetRow && col === puzzle.targetCol) {
      setSolved(true);
      setFeedback(puzzle.solutionText);
    } else {
      const targetSquare = `${files[puzzle.targetCol]}${ranks[puzzle.targetRow]}`;
      setFeedback(`Close! Look at ${targetSquare} for an unstoppable checkmate.`);
    }
  };

  const nextPuzzle = () => {
    setPuzzleIdx((prev) => (prev + 1) % CHESS_PUZZLES.length);
    setSolved(false);
    setFeedback(null);
  };

  const resetPuzzle = () => {
    setSolved(false);
    setFeedback(null);
  };

  return (
    <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
          Mate-in-1 ({puzzleIdx + 1}/{CHESS_PUZZLES.length}) · {puzzle.name}
        </span>

        <div className="flex items-center gap-2">
          {solved && (
            <button
              type="button"
              onClick={resetPuzzle}
              className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Replay
            </button>
          )}
          <button
            type="button"
            onClick={nextPuzzle}
            className="inline-flex items-center gap-0.5 font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            Next
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <div className="grid grid-cols-4 w-36 h-36 rounded-lg overflow-hidden border border-[var(--border-strong)]">
            {Array.from({ length: 16 }).map((_, idx) => {
              const row = Math.floor(idx / 4);
              const col = idx % 4;
              const isLight = (row + col) % 2 === 0;
              const isTarget = row === puzzle.targetRow && col === puzzle.targetCol;

              let piece = '';
              let isWhitePiece = false;

              const staticMatch = puzzle.staticPieces.find(
                (p) => p.row === row && p.col === col
              );
              if (staticMatch) {
                piece = staticMatch.piece;
                isWhitePiece = Boolean(staticMatch.isWhite);
              }

              if (!solved && row === puzzle.moverStart[0] && col === puzzle.moverStart[1]) {
                piece = puzzle.moverPiece;
                isWhitePiece = true;
              }
              if (solved && isTarget) {
                piece = puzzle.moverPiece;
                isWhitePiece = true;
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSquareClick(row, col)}
                  title={`${files[col]}${ranks[row]}`}
                  className={`relative flex items-center justify-center text-lg leading-none transition-colors cursor-pointer ${
                    solved && isTarget
                      ? 'bg-[var(--emerald)]/35'
                      : isTarget && !solved
                        ? 'bg-[var(--accent-soft)] hover:bg-[var(--accent)]/30'
                        : isLight
                          ? 'bg-[var(--bg-secondary)]'
                          : 'bg-[var(--bg-primary)]'
                  }`}
                >
                  {col === 0 && (
                    <span className="absolute top-0.5 left-1 font-mono-tech text-[8px] text-[var(--text-muted)] opacity-70 pointer-events-none">
                      {ranks[row]}
                    </span>
                  )}
                  {row === 3 && (
                    <span className="absolute bottom-0.5 right-1 font-mono-tech text-[8px] text-[var(--text-muted)] opacity-70 pointer-events-none">
                      {files[col]}
                    </span>
                  )}

                  <span
                    className={
                      isWhitePiece
                        ? 'text-[var(--accent)] font-bold drop-shadow'
                        : 'text-[var(--text-primary)] opacity-90'
                    }
                  >
                    {piece}
                  </span>
                  {isTarget && !solved && (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] opacity-75 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start gap-1.5">
            {solved && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--emerald)] shrink-0 mt-0.5" />}
            <p
              className={`text-xs leading-snug ${
                solved ? 'text-[var(--emerald)] font-medium' : 'text-[var(--text-secondary)]'
              }`}
            >
              {feedback ?? puzzle.prompt}
            </p>
          </div>
          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Chess.com Peak Rapid: 1436
          </p>
        </div>
      </div>
    </div>
  );
}

export function BeyondEngineering() {
  const iconMap: Record<string, typeof Crown> = {
    edugate: Users,
    'american-workshop': Globe2,
    chess: Crown,
    tennis: Trophy,
  };

  return (
    <section
      id="beyond"
      className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <span className="section-label">04 // Leadership, Culture & Strategy</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
            Beyond the{' '}
            <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
              Terminal
            </span>
            .
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Representing dual-degree engineering to hundreds of students, facilitating cross-cultural
            exchanges, and sharpening tactical discipline on the chessboard and court.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXTRACURRICULARS.map((item, idx) => {
            const Icon = iconMap[item.id] ?? Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="text-xs font-medium text-[var(--text-secondary)]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] whitespace-nowrap">
                      {item.metric}
                    </span>
                  </div>

                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.period}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {item.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {item.interactiveType === 'chess' && <MiniChessTactic />}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
