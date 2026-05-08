import { useState } from 'react';

function QuizQuestion({ q, index, revealed, onReveal }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (option) => {
    if (revealed) return;
    setSelected(option);
    onReveal();
  };

  const getOptionClass = (option) => {
    if (!revealed || selected !== option && option !== q.answer) {
      if (selected === option && !revealed) return 'quiz-option border-violet-500/60 bg-violet-500/10 text-white';
      return 'quiz-option';
    }
    if (option === q.answer) return 'quiz-option quiz-option-correct';
    if (option === selected) return 'quiz-option quiz-option-wrong';
    return 'quiz-option opacity-40';
  };

  return (
    <div className="glass-card p-5 transition-all duration-300">
      <div className="flex items-start gap-3 mb-4">
        <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-violet-600/20 border border-violet-500/30
                         flex items-center justify-center text-xs font-bold text-violet-400">
          Q{index + 1}
        </span>
        <p className="text-gray-100 text-sm sm:text-base font-medium leading-snug">{q.question}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ml-10">
        {q.options.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            disabled={revealed}
            className={getOptionClass(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {revealed && (
        <div className="mt-4 ml-10 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 animate-fade-in">
          <p className="text-xs text-blue-300">
            <span className="font-semibold">💡 Explanation:</span> {q.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

export default function QuizCard({ quiz }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [revealedMap, setRevealedMap] = useState({});
  const [showAll, setShowAll] = useState(false);

  const handleReveal = (index) => {
    if (revealedMap[index]) return;
    setRevealedMap((prev) => ({ ...prev, [index]: true }));
    setRevealedCount((c) => c + 1);
  };

  const handleShowAll = () => {
    const all = {};
    quiz.forEach((_, i) => { all[i] = true; });
    setRevealedMap(all);
    setRevealedCount(quiz.length);
    setShowAll(true);
  };

  const score = Object.keys(revealedMap).length;
  const allRevealed = score === quiz.length;

  return (
    <div className="glass-card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧠</span>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Practice Quiz</h3>
        </div>
        <div className="flex items-center gap-3">
          {revealedCount > 0 && (
            <span className="text-xs text-gray-500">{revealedCount}/{quiz.length} answered</span>
          )}
          {!allRevealed && (
            <button
              id="reveal-all-btn"
              onClick={handleShowAll}
              className="text-xs text-violet-400 hover:text-violet-300 transition-colors
                         px-3 py-1.5 rounded-lg border border-violet-500/20 hover:border-violet-500/40"
            >
              Reveal All
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {quiz.map((q, i) => (
          <QuizQuestion
            key={i}
            q={q}
            index={i}
            revealed={!!revealedMap[i]}
            onReveal={() => handleReveal(i)}
          />
        ))}
      </div>

      {allRevealed && (
        <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-violet-600/10 to-blue-600/10
                        border border-violet-500/20 text-center animate-fade-in">
          <p className="text-lg font-bold gradient-text mb-1">Quiz Complete! 🎉</p>
          <p className="text-sm text-gray-400">Great effort! Review the explanations above to strengthen your understanding.</p>
        </div>
      )}
    </div>
  );
}
