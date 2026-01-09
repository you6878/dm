'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, ClipboardList, MessageSquare } from 'lucide-react';
import type { Member, User } from '@/store/fitnessStore';
import { MemberList } from './MemberList';
import { TrainerSessionForm } from './TrainerSessionForm';
import { FeedbackList } from './FeedbackList';

type TabType = 'session' | 'feedback';

interface TrainerViewProps {
  user: User;
}

export function TrainerView({ user }: TrainerViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('session');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // 성공 메시지 자동 숨기기
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleSubmit = () => {
    // 뒤로가기 + 성공 메시지 표시
    setSelectedMember(null);
    setSuccessMessage('회원정보가 저장되었습니다');
  };

  // 회원 선택 후 수업 기록 폼 화면
  if (selectedMember) {
    return (
      <div className="space-y-6">
        {/* 헤더 */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setSelectedMember(null)}
            className="p-3 glass rounded-xl hover:bg-slate-700/50 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-300" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-amber-500/20">
              {selectedMember.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {selectedMember.name}
              </h1>
              <p className="text-slate-400 text-sm">{selectedMember.phone}</p>
            </div>
          </div>
        </div>

        {/* 수업 기록 폼 */}
        <TrainerSessionForm member={selectedMember} onSubmit={handleSubmit} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 성공 메시지 */}
      {successMessage && (
        <div className="glass rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <p className="text-emerald-400 font-medium">{successMessage}</p>
        </div>
      )}

      {/* 인사말 */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-2">
          안녕하세요, {user.name} 트레이너님! 👋
        </h2>
        <p className="text-slate-400">
          {activeTab === 'session'
            ? '회원을 선택하여 수업 기록을 작성해주세요.'
            : '회원들의 피드백을 확인해보세요.'}
        </p>
      </div>

      {/* 탭 버튼 */}
      <div className="glass rounded-2xl p-1.5 flex gap-1">
        <button
          onClick={() => setActiveTab('session')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
            activeTab === 'session'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/25'
              : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/30'
          }`}
        >
          <ClipboardList className="w-5 h-5" />
          <span>수업 기록</span>
        </button>
        <button
          onClick={() => setActiveTab('feedback')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
            activeTab === 'feedback'
              ? 'bg-gradient-to-r from-violet-500 to-violet-600 text-white shadow-lg shadow-violet-500/25'
              : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/30'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span>피드백 보기</span>
        </button>
      </div>

      {/* 탭 컨텐츠 */}
      {activeTab === 'session' ? (
        <MemberList onSelectMember={setSelectedMember} />
      ) : (
        <FeedbackList trainerId={user.id} />
      )}
    </div>
  );
}

