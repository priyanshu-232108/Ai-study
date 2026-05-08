import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ResultDashboard from './components/ResultDashboard';
import LoadingState from './components/LoadingState';
import { useStudyBuddy } from './hooks/useStudyBuddy';

export default function App() {
  const { result, loading, error, analyze, reset, model, setModel } = useStudyBuddy();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
        {/* Input always visible at top */}
        <InputPanel
          onAnalyze={analyze}
          loading={loading}
          onReset={reset}
          hasResult={!!result}
          model={model}
          onModelChange={setModel}
        />

        {/* Error State */}
        {error && !loading && (
          <div className="glass-card border border-red-500/30 bg-red-500/5 p-4 flex items-start gap-3 animate-fade-in">
            <span className="text-xl flex-shrink-0">⚠️</span>
            <div>
              <p className="font-semibold text-red-300 text-sm mb-1">Something went wrong</p>
              <p className="text-gray-400 text-sm">{error}</p>
              {error.includes('API key') && (
                <p className="text-xs text-gray-500 mt-2">
                  Create a <code className="bg-gray-800 px-1.5 py-0.5 rounded text-violet-300">.env.local</code> file
                  and add <code className="bg-gray-800 px-1.5 py-0.5 rounded text-violet-300">VITE_OPENROUTER_API_KEY=your_key</code>.
                  Get a free key at{' '}
                  <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer"
                     className="text-violet-400 underline hover:text-violet-300">openrouter.ai/keys</a>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingState />}

        {/* Result Dashboard */}
        {result && !loading && <ResultDashboard result={result} />}

        {/* Empty State */}
        {!result && !loading && !error && (
          <div className="text-center py-16 text-gray-600">
            <div className="text-5xl mb-4">🎓</div>
            <p className="text-sm">Your explanation, key points &amp; quiz will appear here</p>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-800/60 py-4 text-center text-xs text-gray-600">
        Built with ❤️ using React + OpenRouter AI &nbsp;·&nbsp; For Class 6–12 Students
      </footer>
    </div>
  );
}
