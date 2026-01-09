'use client';

import { useState } from 'react';
import {
  Dumbbell,
  Mail,
  Lock,
  LogIn,
  Loader2,
  AlertCircle,
  User,
  GraduationCap,
} from 'lucide-react';
import { useFitnessStore } from '@/store/fitnessStore';

// 테스트 계정 정보
const TEST_ACCOUNTS = [
  {
    role: '트레이너',
    email: 'trainer@test.com',
    password: 'test1234',
    icon: GraduationCap,
    color: 'emerald',
  },
  {
    role: '회원',
    email: 'myeongsic89@gmail.com',
    password: 'test1234',
    icon: User,
    color: 'violet',
  },
];

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const login = useFitnessStore((state) => state.login);

  const fillTestAccount = (testEmail: string, testPassword: string) => {
    setEmail(testEmail);
    setPassword(testPassword);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('이메일과 비밀번호를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '로그인에 실패했습니다.');
      }

      login({
        id: data.id,
        email: data.email,
        name: data.name,
        phone: data.phone,
        role: data.role,
        trainerId: data.trainerId,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '로그인 중 오류가 발생했습니다.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* 로고 및 타이틀 */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-emerald-500/20 rounded-3xl mb-6">
            <Dumbbell className="w-12 h-12 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">PT 관리</h1>
          <p className="text-slate-400">트레이너 회원 관리 시스템</p>
        </div>

        {/* 로그인 폼 */}
        <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-white">로그인</h2>
            <p className="text-sm text-slate-400 mt-1">
              계정에 로그인하세요
            </p>
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <p className="text-rose-400 text-sm">{error}</p>
            </div>
          )}

          {/* 이메일 입력 */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              이메일
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                autoComplete="email"
              />
            </div>
          </div>

          {/* 비밀번호 입력 */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              비밀번호
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                autoComplete="current-password"
              />
            </div>
          </div>

          {/* 로그인 버튼 */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/25"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                로그인 중...
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                로그인
              </>
            )}
          </button>

          {/* 역할 안내 */}
          <div className="pt-4 border-t border-slate-700">
            <p className="text-xs text-slate-500 text-center">
              회원은 피드백 작성, 트레이너는 수업 기록을 할 수 있습니다.
            </p>
          </div>
        </form>

        {/* 테스트 계정 안내 */}
        <div className="mt-6 glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 text-center">
            🧪 테스트 계정
          </h3>
          <div className="space-y-3">
            {TEST_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                onClick={() => fillTestAccount(account.email, account.password)}
                className={`w-full p-4 rounded-xl border transition-all duration-200 text-left ${
                  account.color === 'emerald'
                    ? 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50'
                    : 'bg-violet-500/10 border-violet-500/30 hover:bg-violet-500/20 hover:border-violet-500/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      account.color === 'emerald'
                        ? 'bg-emerald-500/20'
                        : 'bg-violet-500/20'
                    }`}
                  >
                    <account.icon
                      className={`w-5 h-5 ${
                        account.color === 'emerald'
                          ? 'text-emerald-400'
                          : 'text-violet-400'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm font-semibold ${
                          account.color === 'emerald'
                            ? 'text-emerald-400'
                            : 'text-violet-400'
                        }`}
                      >
                        {account.role}
                      </span>
                      <span className="text-xs text-slate-500">
                        클릭하여 자동입력
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {account.email}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 text-center mt-4">
            비밀번호: <code className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400">test1234</code>
          </p>
        </div>
      </div>
    </div>
  );
}

