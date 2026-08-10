import { create } from 'zustand';

interface StoreState {
  scrollY: number;
  setScrollY: (scrollY: number) => void;
  activeNavItem: string;
  setActiveNavItem: (item: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  selectedService: string | null;
  setSelectedService: (service: string | null) => void;
}

export const useStore = create<StoreState>((set) => ({
  scrollY: 0,
  setScrollY: (scrollY) => set({ scrollY }),
  activeNavItem: 'home',
  setActiveNavItem: (activeNavItem) => set({ activeNavItem }),
  isMenuOpen: false,
  setIsMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
  selectedService: null,
  setSelectedService: (selectedService) => set({ selectedService }),
}));
