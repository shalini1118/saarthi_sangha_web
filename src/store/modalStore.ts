// src/store/modalStore.ts
import { create } from 'zustand';

interface ModalState {
  showWelcome: boolean;
  showDisclaimer: boolean;
  openWelcome: () => void;
  closeWelcomeAndOpenDisclaimer: () => void;
  closeDisclaimer: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  showWelcome: false,
  showDisclaimer: false,
  
  openWelcome: () => set({ showWelcome: true }),
  
  closeWelcomeAndOpenDisclaimer: () => {
    // This is the key action: it closes one and opens the other in a single, atomic update.
    set({ showWelcome: false, showDisclaimer: true });
    sessionStorage.setItem('hasSeenWelcomeModal', 'true');
  },
  
  closeDisclaimer: () => {
    set({ showDisclaimer: false });
    sessionStorage.setItem('disclaimerAccepted', 'true');
  }
}));