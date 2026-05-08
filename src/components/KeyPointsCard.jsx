export default function KeyPointsCard({ keyPoints }) {
  return (
    <div className="glass-card-hover p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">🔑</span>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Key Points</h3>
        <span className="ml-auto badge bg-violet-500/10 text-violet-400 border border-violet-500/20">
          {keyPoints.length} points
        </span>
      </div>

      <ul className="space-y-2.5 flex-1">
        {keyPoints.map((point, i) => (
          <li
            key={i}
            className="flex items-start gap-3 group"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-violet-600 to-blue-600
                             flex items-center justify-center text-xs font-bold text-white mt-0.5 shadow-sm">
              {i + 1}
            </span>
            <span className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-100 transition-colors">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
