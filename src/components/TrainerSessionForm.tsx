'use client';

import { useState, useRef } from 'react';
import {
  BookOpen,
  Camera,
  Home,
  Save,
  X,
  Image as ImageIcon,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type { Member } from '@/store/fitnessStore';

interface TrainerSessionFormProps {
  member: Member;
  onSubmit: () => void;
}

export function TrainerSessionForm({
  member,
  onSubmit,
}: TrainerSessionFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sessionContent, setSessionContent] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [homework, setHomework] = useState('');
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
    if (!sessionContent.trim()) {
      setError('수업 내용을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: member.id,
          sessionDate: new Date().toISOString(),
          sessionContent: sessionContent.trim(),
          photos,
          homework: homework.trim() || null,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || '저장에 실패했습니다.');
      }

      // 폼 초기화
      setSessionContent('');
      setPhotos([]);
      setHomework('');
      onSubmit();
    } catch (err) {
      console.error('Error creating session:', err);
      setError(
        err instanceof Error ? err.message : '저장 중 오류가 발생했습니다.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-amber-500/20 rounded-2xl">
          <BookOpen className="w-7 h-7 text-amber-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">수업 기록</h2>
          <p className="text-slate-400">{member.name}님의 오늘 수업</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">오늘 수업 내용</h3>
        </div>
        <textarea
          value={sessionContent}
          onChange={(e) => setSessionContent(e.target.value)}
          placeholder={`오늘 진행한 운동을 기록해주세요\n예:\n- 스쿼트 4세트 x 12회\n- 런지 3세트 x 10회\n- 데드리프트 3세트 x 10회`}
          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
          rows={8}
          required
        />
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Camera className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-semibold text-white">수업 사진</h3>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handlePhotoUpload}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-8 border-2 border-dashed border-slate-600 hover:border-emerald-500 rounded-xl transition-colors group"
        >
          <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-emerald-400 transition-colors">
            <ImageIcon className="w-8 h-8" />
            <span className="font-medium">사진 추가하기</span>
            <span className="text-sm text-slate-500">클릭하여 사진을 업로드하세요</span>
          </div>
        </button>

        {photos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
            {photos.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo}
                  alt={`수업 사진 ${index + 1}`}
                  className="w-full h-32 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 p-1.5 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Home className="w-5 h-5 text-rose-400" />
          <h3 className="text-lg font-semibold text-white">집에서 할 운동</h3>
        </div>
        <textarea
          value={homework}
          onChange={(e) => setHomework(e.target.value)}
          placeholder={`회원이 집에서 해야 할 운동을 적어주세요\n예:\n- 스트레칭 10분\n- 플랭크 1분 x 3세트\n- 스쿼트 20개 x 3세트`}
          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors resize-none"
          rows={5}
        />
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="glass rounded-2xl p-4 border border-rose-500/30 bg-rose-500/10 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <p className="text-rose-400 text-sm">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={!sessionContent.trim() || isSubmitting}
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            저장 중...
          </>
        ) : (
          <>
            <Save className="w-5 h-5" />
            수업 기록 저장하기
          </>
        )}
      </button>
    </form>
  );
}

