import { create } from 'zustand';

interface ApplicationState {
    navigationOpen: boolean;
    setNavigationOpen: (open: boolean) => void;
}

export const useApplicationStore = create<ApplicationState>((set) => ({
    navigationOpen: false,
    setNavigationOpen: (open: boolean) => set({ navigationOpen: open }),
}));
