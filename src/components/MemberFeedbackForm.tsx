'use client';

import { useState, useEffect } from 'react';
import {
  ClipboardCheck,
  Dumbbell,
  TrendingUp,
  Activity,
  Send,
  Calendar,
} from 'lucide-react';
import type { Member, TrainerSession } from '@/store/fitnessStore';
import { RatingInput } from './RatingInput';

interface MemberFeedbackFormProps {
  member: Member;
  onSubmit: () => void;
}

export function MemberFeedbackForm({ member, onSubmit }: MemberFeedbackFormProps) {
  const [lastSession, setLastSession] = useState<TrainerSession | null>(null);
  const [homeworkScore, setHomeworkScore] = useState(5);
  const [homeworkReason, setHomeworkReason] = useState('');
  const [bodyImprovementScore, setBodyImprovementScore] = useState(5);
  const [bodyImprovementReason, setBodyImprovementReason] = useState('');
  const [otherExercises, setOtherExercises] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchLastSession = async () => {
      try {
        const res = await fetch(`/api/sessions?userId=${member.id}`);
        if (res.ok) {
          const sessions = await res.json();
          if (sessions.length > 0) {
            const session = sessions[0];
            setLastSession({
              id: session.id.toString(),
              userId: session.userId.toString(),
              userName: session.user?.name || member.name,
              date: session.sessionDate.split('T')[0],
              sessionContent: session.sessionContent || '',
              photos: session.photos || [],
              homework: session.homework || '',
              createdAt: session.createdAt,
            });
          }
        }
      } catch (err) {
        console.error('Error fetching last session:', err);
      }
    };
    fetchLastSession();
  }, [member.id, member.name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: member.id,
          feedbackDate: new Date().toISOString(),
          homeworkScore,
          homeworkReason,
          bodyImprovementScore,
          bodyImprovementReason,
          otherExercises,
        }),
      });

      if (res.ok) {
        onSubmit();
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${month}월 ${day}일 (${weekday}요일)`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-emerald-500/20 rounded-2xl">
          <ClipboardCheck className="w-7 h-7 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">회원 피드백</h2>
          <p className="text-slate-400">{member.name}님의 운동 기록</p>
        </div>
      </div>

      {lastSession && (
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">지난 수업 내용</h3>
            <span className="text-sm text-slate-500">
              {formatDate(lastSession.date)}
            </span>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
            <p className="text-slate-300 whitespace-pre-line text-sm leading-relaxed">
              {lastSession.sessionContent}
            </p>
          </div>
          {lastSession.homework && (
            <div className="border-t border-slate-700 pt-4">
              <p className="text-sm font-medium text-amber-400 mb-2">📝 숙제 운동</p>
              <p className="text-slate-300 whitespace-pre-line text-sm">
                {lastSession.homework}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Dumbbell className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">숙제 운동 수행도</h3>
        </div>
        <RatingInput
          value={homeworkScore}
          onChange={setHomeworkScore}
          label="집에서 꾸준히 숙제 운동을 했나요?"
        />
        {homeworkScore < 7 && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              못한 이유를 알려주세요
            </label>
            <textarea
              value={homeworkReason}
              onChange={(e) => setHomeworkReason(e.target.value)}
              placeholder="예: 업무가 바빠서, 컨디션이 안 좋아서..."
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              rows={3}
            />
          </div>
        )}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-semibold text-white">몸 상태 변화</h3>
        </div>
        <RatingInput
          value={bodyImprovementScore}
          onChange={setBodyImprovementScore}
          label="전주보다 몸이 좋아졌나요?"
        />
        {bodyImprovementScore < 7 && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              이유를 알려주세요
            </label>
            <textarea
              value={bodyImprovementReason}
              onChange={(e) => setBodyImprovementReason(e.target.value)}
              placeholder="예: 근육통이 심해서, 수면 부족..."
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              rows={3}
            />
          </div>
        )}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-5 h-5 text-rose-400" />
          <h3 className="text-lg font-semibold text-white">추가 운동</h3>
        </div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          수업 사이에 다른 운동을 했나요?
        </label>
        <textarea
          value={otherExercises}
          onChange={(e) => setOtherExercises(e.target.value)}
          placeholder="예: 조깅 30분, 수영, 자전거 등..."
          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors resize-none"
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:opacity-50 text-white font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/25"
      >
        <Send className="w-5 h-5" />
        피드백 제출하기
      </button>
    </form>
  );
}

