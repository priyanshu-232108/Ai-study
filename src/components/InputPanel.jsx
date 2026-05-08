import { useState, useRef, useEffect } from 'react';
import { SUBJECTS, CLASS_LEVELS } from '../lib/prompt';
import { FREE_MODELS } from '../hooks/useStudyBuddy';

export default function InputPanel({ onAnalyze, loading, onReset, hasResult, model, onModelChange }) {
  const [topic, setTopic] = useState('');
  const [classLevel, setClassLevel] = useState(10);
  const [subject, setSubject] = useState('General');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [topic]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;
    onAnalyze(topic, classLevel, subject);
  };

  const handleReset = () => {
    setTopic('');
    onReset();
    textareaRef.current?.focus();
  };

  const exampleTopics = [
    'Photosynthesis',
    'Newton\'s Laws',
    'French Revolution',
    'Quadratic Equations',
    'DNA and Genetics',
  ];

  return (
    <div className="glass-card p-6 sm:p-8">
      {/* Hero text */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">Ask anything.</span>{' '}
          <span className="text-gray-100">Learn instantly.</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
          Paste any topic, concept, or question. I'll explain it simply,
          give you key points, and create a quiz — just for you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Selectors Row */}
        <div className="flex gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-400 whitespace-nowrap">Class:</label>
            <select
              id="class-selector"
              value={classLevel}
              onChange={(e) => setClassLevel(Number(e.target.value))}
              disabled={loading}
              className="bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg px-3 py-2
                         focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none
                         disabled:opacity-50"
            >
              {CLASS_LEVELS.map((c) => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-400 whitespace-nowrap">Subject:</label>
            <select
              id="subject-selector"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              disabled={loading}
              className="bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg px-3 py-2
                         focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none
                         disabled:opacity-50"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-400 whitespace-nowrap">AI Model:</label>
            <select
              id="model-selector"
              value={model}
              onChange={(e) => onModelChange(e.target.value)}
              disabled={loading}
              className="bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg px-3 py-2
                         focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none
                         disabled:opacity-50"
            >
              {FREE_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.provider})
                </option>
              ))}
            </select>
            <span className="badge bg-green-500/10 text-green-400 border border-green-500/20">FREE</span>
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            id="topic-input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit(e);
            }}
            placeholder="E.g. Explain photosynthesis, or What is Newton's first law of motion?"
            disabled={loading}
            rows={3}
            className="w-full bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-500
                       rounded-xl px-4 py-3.5 resize-none overflow-hidden
                       focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none
                       transition-all duration-200 text-sm sm:text-base
                       disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <p className="absolute bottom-2.5 right-3 text-xs text-gray-600">Ctrl+Enter to submit</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 items-center">
          <button
            type="submit"
            id="analyze-btn"
            disabled={loading || !topic.trim()}
            className="btn-primary flex items-center gap-2 flex-1 sm:flex-none justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Thinking...
              </>
            ) : (
              <>✨ Explain This</>
            )}
          </button>

          {(hasResult || topic) && (
            <button
              type="button"
              id="reset-btn"
              onClick={handleReset}
              disabled={loading}
              className="btn-secondary"
            >
              ↺ New
            </button>
          )}
        </div>
      </form>

      {/* Example Topics */}
      {!hasResult && !loading && (
        <div className="mt-6 pt-6 border-t border-gray-800">
          <p className="text-xs text-gray-500 mb-3">Try an example:</p>
          <div className="flex flex-wrap gap-2">
            {exampleTopics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700
                           border border-gray-700 hover:border-violet-500/50
                           text-gray-400 hover:text-violet-300 transition-all duration-200"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
