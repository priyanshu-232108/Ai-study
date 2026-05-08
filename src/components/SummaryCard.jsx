import { useState } from 'react';

export default function SummaryCard({ summary }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card-hover p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">📝</span>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Summary</h3>
        </div>
        <button
          id="copy-summary-btn"
          onClick={handleCopy}
          className="text-xs flex items-center gap-1.5 text-gray-500 hover:text-violet-400
                     transition-colors duration-200 px-2 py-1 rounded-lg hover:bg-violet-500/10"
          title="Copy summary"
        >
          {copied ? (
            <><span>✓</span> Copied!</>
          ) : (
            <><span>📋</span> Copy</>
          )}
        </button>
      </div>

      <p className="text-gray-200 text-sm sm:text-base leading-relaxed flex-1">{summary}</p>

      <div className="mt-4 pt-4 border-t border-gray-800/60">
        <p className="text-xs text-gray-600">✨ Simplified by AI for your class level</p>
      </div>
    </div>
  );
}
