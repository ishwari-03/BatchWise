import { create } from 'zustand';

const useUiStore = create((set) => ({
  chatOpen: false,
  activeModal: null,

  toggleChat: () => set((state) => ({ chatOpen: !state.chatOpen })),
  openModal: (name) => set({ activeModal: name }),
  closeModal: () => set({ activeModal: null })
}));

export default useUiStore;
