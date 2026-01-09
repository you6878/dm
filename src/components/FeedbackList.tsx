'use client';

import { useState, useEffect } from 'react';
import {
  MessageSquare,
  Star,
  Calendar,
  User,
  Dumbbell,
  ChevronDown,
  ChevronUp,
  Loader2,
} from 'lucide-react';

interface Feedback {
  id: number;
  feedbackDate: string;
  homeworkScore: number | null;
  homeworkReason: string | null;
  bodyImprovementScore: number | null;
  bodyImprovementReason: string | null;
  otherExercises: string | null;
  photos: string[];
  users: {
    id: number;
    name: string;
    email: string;
    phone: string | null;
  };
  trainer_sessions: {
    id: number;
    sessionDate: string;
    sessionContent: string | null;
  } | null;
}

interface FeedbackListProps {
  trainerId: number;
}

function ScoreDisplay({ score, label }: { score: number | null; label: string }) {
  if (score === null) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-400 text-sm">{label}:</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            className={`w-4 h-4 ${
              s <= score
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function FeedbackCard({ feedback }: { feedback: Feedback }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* 헤더 - 항상 보임 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/20">
            {feedback.users.name.charAt(0)}
          </div>
          <div className="text-left">
            <p className="text-white font-medium">{feedback.users.name}</p>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Calendar className="w-3 h-3" />
              {formatDate(feedback.feedbackDate)}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            {feedback.homeworkScore !== null && (
              <div className="flex items-center gap-1 text-sm">
                <span className="text-slate-500">숙제</span>
                <span className="text-amber-400 font-medium">{feedback.homeworkScore}</span>
              </div>
            )}
            {feedback.bodyImprovementScore !== null && (
              <div className="flex items-center gap-1 text-sm">
                <span className="text-slate-500">몸상태</span>
                <span className="text-emerald-400 font-medium">{feedback.bodyImprovementScore}</span>
              </div>
            )}
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </div>
      </button>

      {/* 상세 내용 - 펼쳤을 때만 보임 */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-slate-700/50">
          {/* 점수 섹션 */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {feedback.homeworkScore !== null && (
              <div className="space-y-2">
                <ScoreDisplay score={feedback.homeworkScore} label="숙제 수행도" />
                {feedback.homeworkReason && (
                  <p className="text-slate-300 text-sm pl-4 border-l-2 border-amber-500/30">
                    {feedback.homeworkReason}
                  </p>
                )}
              </div>
            )}
            {feedback.bodyImprovementScore !== null && (
              <div className="space-y-2">
                <ScoreDisplay score={feedback.bodyImprovementScore} label="몸 상태 개선" />
                {feedback.bodyImprovementReason && (
                  <p className="text-slate-300 text-sm pl-4 border-l-2 border-emerald-500/30">
                    {feedback.bodyImprovementReason}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* 기타 운동 */}
          {feedback.otherExercises && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Dumbbell className="w-4 h-4" />
                <span>기타 운동</span>
              </div>
              <p className="text-slate-300 text-sm pl-6">
                {feedback.otherExercises}
              </p>
            </div>
          )}

          {/* 관련 세션 정보 */}
          {feedback.trainer_sessions && (
            <div className="glass-dark rounded-xl p-3 space-y-1">
              <p className="text-slate-500 text-xs">관련 수업</p>
              <p className="text-slate-300 text-sm">
                {formatDate(feedback.trainer_sessions.sessionDate)}
              </p>
              {feedback.trainer_sessions.sessionContent && (
                <p className="text-slate-400 text-sm">
                  {feedback.trainer_sessions.sessionContent}
                </p>
              )}
            </div>
          )}

          {/* 사진 */}
          {feedback.photos && feedback.photos.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {feedback.photos.map((photo, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg bg-slate-700/50 overflow-hidden"
                >
                  <img
                    src={photo}
                    alt={`피드백 사진 ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function FeedbackList({ trainerId }: FeedbackListProps) {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/feedbacks?trainerId=${trainerId}`);
        if (!res.ok) throw new Error('피드백을 불러오는데 실패했습니다');
        const data = await res.json();
        setFeedbacks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '오류가 발생했습니다');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeedbacks();
  }, [trainerId]);

  if (isLoading) {
    return (
      <div className="glass rounded-2xl p-12 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-violet-400 animate-spin" />
        <p className="text-slate-400">피드백을 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (feedbacks.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center">
          <MessageSquare className="w-8 h-8 text-slate-500" />
        </div>
        <div className="text-center">
          <p className="text-slate-300 font-medium">아직 피드백이 없습니다</p>
          <p className="text-slate-500 text-sm mt-1">
            회원들이 피드백을 작성하면 여기에 표시됩니다
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-violet-400" />
          <span className="text-slate-300 font-medium">
            총 {feedbacks.length}개의 피드백
          </span>
        </div>
      </div>
      {feedbacks.map((feedback) => (
        <FeedbackCard key={feedback.id} feedback={feedback} />
      ))}
    </div>
  );
}
