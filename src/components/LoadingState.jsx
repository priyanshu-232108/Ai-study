export default function LoadingState() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Top row skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Summary skeleton */}
        <div className="glass-card p-5 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="skeleton w-6 h-6 rounded" />
            <div className="skeleton w-20 h-4 rounded" />
          </div>
          <div className="space-y-2">
            <div className="skeleton w-full h-4 rounded" />
            <div className="skeleton w-full h-4 rounded" />
            <div className="skeleton w-3/4 h-4 rounded" />
          </div>
        </div>

        {/* Difficulty skeleton */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="skeleton w-6 h-6 rounded" />
            <div className="skeleton w-20 h-4 rounded" />
          </div>
          <div className="skeleton w-24 h-8 rounded mb-2" />
          <div className="skeleton w-full h-2 rounded-full" />
        </div>
      </div>

      {/* Key Points skeleton */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="skeleton w-6 h-6 rounded" />
          <div className="skeleton w-24 h-4 rounded" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="skeleton w-5 h-5 rounded-full flex-shrink-0" />
              <div className="skeleton flex-1 h-4 rounded" style={{ width: `${75 + Math.random() * 25}%` }} />
            </div>
          ))}
        </div>
      </div>

      {/* Quiz skeleton */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-5">
          <div className="skeleton w-6 h-6 rounded" />
          <div className="skeleton w-28 h-4 rounded" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-gray-800 rounded-xl p-5">
              <div className="skeleton w-full h-4 rounded mb-4" />
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="skeleton h-10 rounded-xl" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Loading message */}
      <div className="text-center py-4">
        <div className="inline-flex items-center gap-3 text-gray-400 text-sm">
          <svg className="animate-spin w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <span>AI is thinking... this usually takes 3–5 seconds</span>
        </div>
      </div>
    </div>
  );
}
