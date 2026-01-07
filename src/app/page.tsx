'use client';

import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { MemberList } from '@/components/MemberList';
import { MemberDetail } from '@/components/MemberDetail';
import type { Member } from '@/store/fitnessStore';

export default function Home() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="glass sticky top-0 z-50 mb-6">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-xl">
              <Dumbbell className="w-7 h-7 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">PT 관리</h1>
              <p className="text-xs text-slate-400">트레이너 회원 관리 시스템</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {selectedMember ? (
          <MemberDetail
            member={selectedMember}
            onBack={() => setSelectedMember(null)}
          />
        ) : (
          <MemberList onSelectMember={setSelectedMember} />
        )}
      </main>
    </div>
  );
}
