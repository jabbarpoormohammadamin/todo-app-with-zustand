import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Filter = "All" | "Active" | "Completed";

type UIStore = {
  filter: Filter;
  darkMode: boolean;
  setFilter: (filter: Filter) => void;
  toggleDarkMode: () => void;
};

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      filter: "All",
      darkMode: false,
      setFilter: (filter) => set({ filter }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: "todo-storage" },
  ),
);
