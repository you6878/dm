import { create } from 'zustand';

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
  selectedMemberId: string | null;
  setSelectedMember: (memberId: string | null) => void;
}

export const useFitnessStore = create<FitnessStore>()((set) => ({
  selectedMemberId: null,
  setSelectedMember: (memberId) => set({ selectedMemberId: memberId }),
}));

