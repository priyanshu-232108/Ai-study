const difficultyConfig = {
  Easy: {
    color: 'text-green-300',
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    dot: 'bg-green-400',
    emoji: '🟢',
    desc: 'Great for beginners',
  },
  Medium: {
    color: 'text-yellow-300',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    dot: 'bg-yellow-400',
    emoji: '🟡',
    desc: 'Requires some focus',
  },
  Hard: {
    color: 'text-red-300',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    dot: 'bg-red-400',
    emoji: '🔴',
    desc: 'Challenge yourself',
  },
};

export default function DifficultyBadge({ difficulty }) {
  const config = difficultyConfig[difficulty] || difficultyConfig['Medium'];

  return (
    <div className={`glass-card p-5 h-full flex flex-col justify-between ${config.bg} border ${config.border}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">📊</span>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Difficulty</h3>
      </div>

      <div>
        <div className={`flex items-center gap-2 mb-1`}>
          <span className={`w-3 h-3 rounded-full ${config.dot} shadow-lg`}></span>
          <span className={`text-2xl font-bold ${config.color}`}>{difficulty}</span>
        </div>
        <p className="text-xs text-gray-500">{config.desc}</p>
      </div>

      {/* Visual bar */}
      <div className="mt-4 h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            difficulty === 'Easy' ? 'w-1/3 bg-green-400' :
            difficulty === 'Medium' ? 'w-2/3 bg-yellow-400' :
            'w-full bg-red-400'
          }`}
        />
      </div>
    </div>
  );
}
