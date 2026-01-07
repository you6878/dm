'use client';

import { useState } from 'react';
import { ArrowLeft, ClipboardList, Pencil } from 'lucide-react';
import type { Member } from '@/store/fitnessStore';
import { MemberFeedbackForm } from './MemberFeedbackForm';
import { TrainerSessionForm } from './TrainerSessionForm';

interface MemberDetailProps {
  member: Member;
  onBack: () => void;
}

type TabType = 'feedback' | 'session';

export function MemberDetail({ member, onBack }: MemberDetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('feedback');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-3 glass rounded-xl hover:bg-slate-700/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-300" />
        </button>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
            {member.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{member.name}</h1>
            <p className="text-slate-400 text-sm">{member.phone}</p>
          </div>
        </div>
      </div>

      {/* 성공 메시지 */}
      {submitted && (
        <div className="glass rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/10">
          <p className="text-emerald-400 text-center font-medium">
            ✅ 저장되었습니다!
          </p>
        </div>
      )}

      {/* 탭 네비게이션 */}
      <div className="glass rounded-2xl p-2 flex gap-2">
        <button
          onClick={() => setActiveTab('feedback')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
            activeTab === 'feedback'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <ClipboardList className="w-5 h-5" />
          <span>회원 피드백</span>
        </button>
        <button
          onClick={() => setActiveTab('session')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
            activeTab === 'session'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Pencil className="w-5 h-5" />
          <span>수업 기록</span>
        </button>
      </div>

      {/* 폼 */}
      {activeTab === 'feedback' ? (
        <MemberFeedbackForm member={member} onSubmit={handleSubmit} />
      ) : (
        <TrainerSessionForm member={member} onSubmit={handleSubmit} />
      )}
    </div>
  );
}

