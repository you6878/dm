'use client';

import { Dumbbell, LogOut, User as UserIcon } from 'lucide-react';
import { useFitnessStore } from '@/store/fitnessStore';
import { LoginForm } from '@/components/LoginForm';
import { MemberView } from '@/components/MemberView';
import { TrainerView } from '@/components/TrainerView';

export default function Home() {
  const currentUser = useFitnessStore((state) => state.currentUser);
  const logout = useFitnessStore((state) => state.logout);

  // 로그인하지 않은 경우 로그인 화면 표시
  if (!currentUser) {
    return <LoginForm />;
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'TRAINER':
        return '트레이너';
      case 'MEMBER':
        return '회원';
      case 'ADMIN':
        return '관리자';
      default:
        return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'TRAINER':
        return 'bg-amber-500/20 text-amber-400';
      case 'MEMBER':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'ADMIN':
        return 'bg-purple-500/20 text-purple-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="glass sticky top-0 z-50 mb-6">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-xl">
                <Dumbbell className="w-7 h-7 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">PT 관리</h1>
                <p className="text-xs text-slate-400">
                  트레이너 회원 관리 시스템
                </p>
              </div>
            </div>

            {/* 사용자 정보 & 로그아웃 */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg">
                  <UserIcon className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-white font-medium">
                    {currentUser.name}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${getRoleColor(currentUser.role)}`}
                  >
                    {getRoleLabel(currentUser.role)}
                  </span>
                </div>
              </div>
              <button
                onClick={logout}
                className="p-2.5 glass rounded-xl hover:bg-slate-700/50 transition-colors group"
                title="로그아웃"
              >
                <LogOut className="w-5 h-5 text-slate-400 group-hover:text-rose-400 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {currentUser.role === 'MEMBER' ? (
          <MemberView user={currentUser} />
        ) : (
          <TrainerView user={currentUser} />
        )}
      </main>
    </div>
  );
}
