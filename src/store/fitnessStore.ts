import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'ADMIN' | 'TRAINER' | 'MEMBER';

export type User = {
  id: number;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  trainerId?: number;
};

export type Member = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  registeredAt: string;
};

export type TrainerSession = {
  id: string;
  userId: string;
  userName: string;
  date: string;
  sessionContent: string;
  photos: string[];
  homework: string;
  createdAt: string;
};

export type MemberFeedback = {
  id: string;
  userId: string;
  userName: string;
  date: string;
  homeworkScore: number;
  homeworkReason: string;
  bodyImprovementScore: number;
  bodyImprovementReason: string;
  otherExercises: string;
  createdAt: string;
};

interface FitnessStore {
  currentUser: User | null;
  selectedMemberId: string | null;
  login: (user: User) => void;
  logout: () => void;
  setSelectedMember: (memberId: string | null) => void;
}

export const useFitnessStore = create<FitnessStore>()(
  persist(
    (set) => ({
      currentUser: null,
      selectedMemberId: null,
      login: (user) => set({ currentUser: user }),
      logout: () => set({ currentUser: null, selectedMemberId: null }),
      setSelectedMember: (memberId) => set({ selectedMemberId: memberId }),
    }),
    {
      name: 'fitness-store',
      partialize: (state) => ({ currentUser: state.currentUser }),
    },
  ),
);

