import { create } from 'zustand';

interface UserProfile {
  id: string;
  nombre: string;
  email: string;
  rol: 'estudiante' | 'docente';
  nivel: number;
  puntos: number;
  badges: string[];
}

interface GameState {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  advanceLevel: () => void;
  addBadge: (badge: string) => void;
  addPoints: (points: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  advanceLevel: () =>
    set((state) => ({
      user: state.user ? { ...state.user, nivel: state.user.nivel + 1 } : null,
    })),
  addBadge: (badge) =>
    set((state) => ({
      user: state.user ? { ...state.user, badges: [...state.user.badges, badge] } : null,
    })),
  addPoints: (points) =>
    set((state) => ({
      user: state.user ? { ...state.user, puntos: state.user.puntos + points } : null,
    })),
}));
