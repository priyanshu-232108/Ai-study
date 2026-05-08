export default function Header() {
  return (
    <header className="border-b border-gray-800/60 bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-lg shadow-lg shadow-violet-500/20">
            🎓
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none gradient-text">AI Study Buddy</h1>
            <p className="text-xs text-gray-500 mt-0.5">Powered by Gemini AI</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 bg-gray-800/60 px-3 py-1.5 rounded-full border border-gray-700/50">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            AI Ready
          </span>
        </div>
      </div>
    </header>
  );
}
