import SummaryCard from './SummaryCard';
import KeyPointsCard from './KeyPointsCard';
import DifficultyBadge from './DifficultyBadge';
import QuizCard from './QuizCard';

export default function ResultDashboard({ result }) {
  return (
    <div className="space-y-4 animate-slide-up">
      {/* Row 1: Summary + Difficulty */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <SummaryCard summary={result.summary} />
        </div>
        <div>
          <DifficultyBadge difficulty={result.difficulty} />
        </div>
      </div>

      {/* Row 2: Key Points */}
      <KeyPointsCard keyPoints={result.keyPoints} />

      {/* Row 3: Quiz */}
      <QuizCard quiz={result.quiz} />
    </div>
  );
}
