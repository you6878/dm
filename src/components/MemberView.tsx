'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ClipboardCheck,
  Dumbbell,
  TrendingUp,
  Activity,
  Send,
  Calendar,
  Loader2,
  AlertCircle,
  X,
  CheckCircle,
  BookOpen,
  Image as ImageIcon,
  FileText,
  Camera,
  Star,
} from 'lucide-react';
import type { User, TrainerSession } from '@/store/fitnessStore';
import { RatingInput } from './RatingInput';

interface MemberViewProps {
  user: User;
}

interface MemberFeedback {
  id: number;
  sessionId: number | null;
  homeworkScore: number | null;
  homeworkReason: string | null;
  bodyImprovementScore: number | null;
  bodyImprovementReason: string | null;
  otherExercises: string | null;
  photos: string[];
  feedbackDate: string;
}

interface FeedbackModalProps {
  session: TrainerSession;
  onClose: () => void;
  onSubmit: (feedback: MemberFeedback) => void;
  userId: number;
}

function FeedbackModal({
  session,
  onClose,
  onSubmit,
  userId,
}: FeedbackModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [homeworkScore, setHomeworkScore] = useState(5);
  const [homeworkReason, setHomeworkReason] = useState('');
  const [bodyImprovementScore, setBodyImprovementScore] = useState(5);
  const [bodyImprovementReason, setBodyImprovementReason] = useState('');
  const [otherExercises, setOtherExercises] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotos((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          sessionId: parseInt(session.id),
          feedbackDate: new Date().toISOString(),
          homeworkScore,
          homeworkReason: homeworkReason.trim() || null,
          bodyImprovementScore,
          bodyImprovementReason: bodyImprovementReason.trim() || null,
          otherExercises: otherExercises.trim() || null,
          photos,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || '제출에 실패했습니다.');
      }

      const feedback = await res.json();
      onSubmit({
        id: feedback.id,
        sessionId: parseInt(session.id),
        homeworkScore,
        homeworkReason: homeworkReason.trim() || null,
        bodyImprovementScore,
        bodyImprovementReason: bodyImprovementReason.trim() || null,
        otherExercises: otherExercises.trim() || null,
        photos,
        feedbackDate: new Date().toISOString(),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '제출 중 오류가 발생했습니다.',
      );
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 배경 오버레이 */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 모달 컨텐츠 */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto glass rounded-3xl p-6 animate-fade-in">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">숙제 진행사항</h2>
            <p className="text-sm text-slate-400">{formatDate(session.date)}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* 숙제 내용 */}
        {session.homework && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6">
            <p className="text-sm font-medium text-amber-400 mb-2">
              📝 숙제 운동
            </p>
            <p className="text-slate-300 whitespace-pre-line text-sm">
              {session.homework}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 숙제 사진 업로드 */}
          <div className="bg-slate-800/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Camera className="w-4 h-4 text-violet-400" />
              <h3 className="font-semibold text-white">숙제 사진</h3>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="hidden"
            />

            {photos.length > 0 ? (
              <div className="grid grid-cols-3 gap-2 mb-3">
                {photos.map((photo, idx) => (
                  <div key={idx} className="relative aspect-square">
                    <img
                      src={photo}
                      alt={`숙제 사진 ${idx + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 border-2 border-dashed border-slate-600 hover:border-violet-500 rounded-xl text-slate-400 hover:text-violet-400 transition-colors flex items-center justify-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              사진 추가하기
            </button>
          </div>

          {/* 숙제 운동 수행도 */}
          <div className="bg-slate-800/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Dumbbell className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-white">숙제 운동 수행도</h3>
            </div>
            <RatingInput
              value={homeworkScore}
              onChange={setHomeworkScore}
              label="집에서 꾸준히 숙제 운동을 했나요?"
            />
            {homeworkScore < 7 && (
              <div className="mt-3">
                <textarea
                  value={homeworkReason}
                  onChange={(e) => setHomeworkReason(e.target.value)}
                  placeholder="못한 이유를 알려주세요..."
                  className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none text-sm"
                  rows={2}
                />
              </div>
            )}
          </div>

          {/* 몸 상태 변화 */}
          <div className="bg-slate-800/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h3 className="font-semibold text-white">몸 상태 변화</h3>
            </div>
            <RatingInput
              value={bodyImprovementScore}
              onChange={setBodyImprovementScore}
              label="전주보다 몸이 좋아졌나요?"
            />
            {bodyImprovementScore < 7 && (
              <div className="mt-3">
                <textarea
                  value={bodyImprovementReason}
                  onChange={(e) => setBodyImprovementReason(e.target.value)}
                  placeholder="이유를 알려주세요..."
                  className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none text-sm"
                  rows={2}
                />
              </div>
            )}
          </div>

          {/* 추가 운동 */}
          <div className="bg-slate-800/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-rose-400" />
              <h3 className="font-semibold text-white">추가 운동</h3>
            </div>
            <textarea
              value={otherExercises}
              onChange={(e) => setOtherExercises(e.target.value)}
              placeholder="수업 사이에 다른 운동을 했나요? (조깅, 수영 등)"
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors resize-none text-sm"
              rows={2}
            />
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <p className="text-rose-400 text-sm">{error}</p>
            </div>
          )}

          {/* 버튼 */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  제출 중...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  제출하기
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 사진 상세 모달
interface PhotoModalProps {
  photo: string;
  date: string;
  onClose: () => void;
}

function PhotoModal({ photo, date, onClose }: PhotoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative max-w-4xl w-full animate-fade-in">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 hover:bg-slate-700/50 rounded-xl transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src={photo}
            alt={`수업 사진 - ${date}`}
            className="w-full h-auto max-h-[80vh] object-contain"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-white text-sm">{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 별점 표시 컴포넌트
function StarRating({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(10)].map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${
            i < score ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-slate-400">{score}/10</span>
    </div>
  );
}

export function MemberView({ user }: MemberViewProps) {
  const [sessions, setSessions] = useState<TrainerSession[]>([]);
  const [feedbacks, setFeedbacks] = useState<MemberFeedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<TrainerSession | null>(
    null,
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<{
    url: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 세션과 피드백을 병렬로 가져오기
        const [sessionsRes, feedbacksRes] = await Promise.all([
          fetch(`/api/sessions?userId=${user.id}`),
          fetch(`/api/feedbacks?userId=${user.id}`),
        ]);

        if (sessionsRes.ok) {
          const data = await sessionsRes.json();
          const formatted = data.map(
            (session: {
              id: number;
              userId: number;
              users?: { name: string };
              sessionDate: string;
              sessionContent?: string;
              photos?: string[];
              homework?: string;
              createdAt: string;
            }) => ({
              id: session.id.toString(),
              userId: session.userId.toString(),
              userName: session.users?.name || user.name,
              date: session.sessionDate.split('T')[0],
              sessionContent: session.sessionContent || '',
              photos: session.photos || [],
              homework: session.homework || '',
              createdAt: session.createdAt,
            }),
          );
          setSessions(formatted);
        }

        if (feedbacksRes.ok) {
          const data = await feedbacksRes.json();
          setFeedbacks(data);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [user.id, user.name]);

  // 성공 메시지 자동 숨기기
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleFeedbackSubmit = (newFeedback: MemberFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
    setSelectedSession(null);
    setSuccessMessage('피드백이 제출되었습니다');
  };

  // 세션에 해당하는 피드백 찾기
  const getFeedbackForSession = (sessionId: string): MemberFeedback | null => {
    return (
      feedbacks.find((f) => f.sessionId === parseInt(sessionId)) || null
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${month}월 ${day}일 (${weekday}요일)`;
  };

  // 모든 사진 추출 (세션 + 피드백)
  const allPhotos = [
    ...sessions.flatMap((session) =>
      session.photos.map((photo) => ({
        url: photo,
        date: formatDate(session.date),
        type: '수업',
      })),
    ),
    ...feedbacks.flatMap((feedback) =>
      (feedback.photos || []).map((photo) => ({
        url: photo,
        date: formatDate(feedback.feedbackDate),
        type: '숙제',
      })),
    ),
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 bg-emerald-500/20 rounded-2xl">
          <ClipboardCheck className="w-7 h-7 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">수업 기록</h2>
          <p className="text-slate-400">{user.name}님의 운동 기록</p>
        </div>
      </div>

      {/* 성공 메시지 */}
      {successMessage && (
        <div className="glass rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <p className="text-emerald-400 font-medium">{successMessage}</p>
        </div>
      )}

      {/* 사진 섹션 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-bold text-white">사진</h3>
          {allPhotos.length > 0 && (
            <span className="px-2 py-0.5 bg-violet-500/30 text-violet-300 text-xs rounded-full">
              {allPhotos.length}장
            </span>
          )}
        </div>

        {allPhotos.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {allPhotos.map((photo, idx) => (
              <button
                key={idx}
                onClick={() =>
                  setSelectedPhoto({ url: photo.url, date: photo.date })
                }
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img
                  src={photo.url}
                  alt={`${photo.type} 사진 - ${photo.date}`}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white text-xs font-medium">
                      {photo.date}
                    </p>
                    <p className="text-white/70 text-[10px]">{photo.type}</p>
                  </div>
                </div>
                {/* 타입 배지 */}
                <div
                  className={`absolute top-1 right-1 px-1.5 py-0.5 text-[10px] rounded-md ${
                    photo.type === '숙제'
                      ? 'bg-amber-500/80 text-white'
                      : 'bg-emerald-500/80 text-white'
                  }`}
                >
                  {photo.type}
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-violet-400 rounded-xl transition-colors" />
              </button>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl p-6 text-center">
            <ImageIcon className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400">아직 등록된 사진이 없습니다.</p>
          </div>
        )}
      </div>

      {/* 구분선 */}
      <div className="border-t border-slate-700/50" />

      {/* 피드 섹션 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">피드</h3>
        </div>

        {sessions.length > 0 ? (
          <div className="space-y-4">
            {sessions.map((session) => {
              const feedback = getFeedbackForSession(session.id);

              return (
                <div key={session.id} className="glass rounded-2xl p-5">
                  {/* 날짜 */}
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-400">
                      {formatDate(session.date)}
                    </span>
                  </div>

                  {/* 수업 내용 */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-medium text-slate-300">
                        수업 내용
                      </span>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4">
                      <p className="text-slate-300 whitespace-pre-line text-sm leading-relaxed">
                        {session.sessionContent ||
                          '기록된 수업 내용이 없습니다.'}
                      </p>
                    </div>
                  </div>

                  {/* 숙제 */}
                  {session.homework && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Dumbbell className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-medium text-amber-400">
                          숙제 운동
                        </span>
                      </div>
                      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                        <p className="text-slate-300 whitespace-pre-line text-sm">
                          {session.homework}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 제출된 피드백 표시 */}
                  {feedback ? (
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm font-medium text-emerald-400">
                          숙제 진행사항 (제출 완료)
                        </span>
                      </div>

                      {/* 피드백 사진 */}
                      {feedback.photos && feedback.photos.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs text-slate-400 mb-2">
                            📸 숙제 사진
                          </p>
                          <div className="flex gap-2 overflow-x-auto pb-2">
                            {feedback.photos.map((photo, idx) => (
                              <button
                                key={idx}
                                onClick={() =>
                                  setSelectedPhoto({
                                    url: photo,
                                    date: formatDate(feedback.feedbackDate),
                                  })
                                }
                                className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden"
                              >
                                <img
                                  src={photo}
                                  alt={`숙제 사진 ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 숙제 수행도 */}
                      {feedback.homeworkScore !== null && (
                        <div className="bg-slate-800/30 rounded-xl p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-slate-400">
                              숙제 운동 수행도
                            </span>
                          </div>
                          <StarRating score={feedback.homeworkScore} />
                          {feedback.homeworkReason && (
                            <p className="text-xs text-slate-400 mt-2">
                              {feedback.homeworkReason}
                            </p>
                          )}
                        </div>
                      )}

                      {/* 몸 상태 변화 */}
                      {feedback.bodyImprovementScore !== null && (
                        <div className="bg-slate-800/30 rounded-xl p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-slate-400">
                              몸 상태 변화
                            </span>
                          </div>
                          <StarRating score={feedback.bodyImprovementScore} />
                          {feedback.bodyImprovementReason && (
                            <p className="text-xs text-slate-400 mt-2">
                              {feedback.bodyImprovementReason}
                            </p>
                          )}
                        </div>
                      )}

                      {/* 추가 운동 */}
                      {feedback.otherExercises && (
                        <div className="bg-slate-800/30 rounded-xl p-3">
                          <span className="text-xs text-slate-400">
                            추가 운동
                          </span>
                          <p className="text-sm text-slate-300 mt-1">
                            {feedback.otherExercises}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* 숙제 진행사항 입력 버튼 */
                    <button
                      onClick={() => setSelectedSession(session)}
                      className="w-full py-3 mt-2 bg-gradient-to-r from-amber-500/20 to-amber-600/20 hover:from-amber-500/30 hover:to-amber-600/30 border border-amber-500/30 text-amber-400 font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <ClipboardCheck className="w-4 h-4" />
                      숙제 진행사항 입력하기
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass rounded-2xl p-6 text-center">
            <Calendar className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400">아직 기록된 수업이 없습니다.</p>
          </div>
        )}
      </div>

      {/* 피드백 모달 */}
      {selectedSession && (
        <FeedbackModal
          session={selectedSession}
          onClose={() => setSelectedSession(null)}
          onSubmit={handleFeedbackSubmit}
          userId={user.id}
        />
      )}

      {/* 사진 상세 모달 */}
      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto.url}
          date={selectedPhoto.date}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </div>
  );
}
