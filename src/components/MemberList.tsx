'use client';

import { User, Plus, ChevronRight, Loader2 } from 'lucide-react';
import type { Member } from '@/store/fitnessStore';
import { useState, useEffect } from 'react';

interface MemberListProps {
  onSelectMember: (member: Member) => void;
}

interface ApiUser {
  id: number;
  email: string;
  name: string;
  phone: string | null;
  createdAt: string;
}

export function MemberList({ onSelectMember }: MemberListProps) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddingMember, setIsAddingMember] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/users/members');
      if (!response.ok) throw new Error('Failed to fetch members');

      const data: ApiUser[] = await response.json();

      const formattedMembers: Member[] = data.map((user) => ({
        id: user.id.toString(),
        name: user.name,
        phone: user.phone || '',
        email: user.email,
        registeredAt: user.createdAt.split('T')[0],
      }));

      setMembers(formattedMembers);
      setError(null);
    } catch (err) {
      console.error('Error fetching members:', err);
      setError('회원 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleAddMember = async () => {
    if (!newMemberName.trim() || !newMemberEmail.trim()) {
      alert('이름과 이메일은 필수입니다.');
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newMemberEmail.trim(),
          password: 'temp1234',
          name: newMemberName.trim(),
          phone: newMemberPhone.trim(),
          role: 'MEMBER',
          trainerId: 1,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to add member');
      }

      await fetchMembers();
      setNewMemberName('');
      setNewMemberPhone('');
      setNewMemberEmail('');
      setIsAddingMember(false);
    } catch (err) {
      console.error('Error adding member:', err);
      alert(err instanceof Error ? err.message : '회원 추가에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        <span className="ml-3 text-slate-400">회원 목록 불러오는 중...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass rounded-2xl p-6 text-center">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={fetchMembers}
          className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-xl transition-all"
        >
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-emerald-500/20 rounded-xl">
            <User className="w-6 h-6 text-emerald-400" />
          </div>
          회원 목록
        </h2>
        <button
          onClick={() => setIsAddingMember(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">회원 추가</span>
        </button>
      </div>

      {isAddingMember && (
        <div className="glass rounded-2xl p-6 mb-4">
          <h3 className="text-lg font-semibold text-white mb-4">새 회원 등록</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="이름 *"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <input
              type="email"
              placeholder="이메일 *"
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <input
              type="tel"
              placeholder="전화번호"
              value={newMemberPhone}
              onChange={(e) => setNewMemberPhone(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <div className="flex gap-3">
              <button
                onClick={handleAddMember}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                등록
              </button>
              <button
                onClick={() => setIsAddingMember(false)}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}

      {members.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <User className="w-12 h-12 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-400">등록된 회원이 없습니다.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {members.map((member, index) => (
            <button
              key={member.id}
              onClick={() => onSelectMember(member)}
              className="glass rounded-2xl p-5 text-left hover:bg-slate-700/50 transition-all duration-300 group"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {member.phone || '연락처 없음'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

