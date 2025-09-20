"use client";
import { create } from "zustand";

export type ScheduleItem = {
  id: string;
  title: string;
  time: string;
  color: string; // Tailwind color class e.g., bg-indigo-500
};

interface DashboardState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;

  month: Date;
  setMonth: (d: Date) => void;

  search: string;
  setSearch: (q: string) => void;

  schedule: ScheduleItem[];
  setSchedule: (items: ScheduleItem[]) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  month: new Date(),
  setMonth: (d) => set({ month: d }),

  search: "",
  setSearch: (q) => set({ search: q }),

  schedule: [
    { id: "1", title: "Storytelling dalam Pemasaran", time: "09:00 - 11:00", color: "bg-indigo-500" },
    { id: "2", title: "Pemrograman Frontend Modern", time: "12:00 - 14:00", color: "bg-purple-500" },
    { id: "3", title: "Pengembangan API", time: "14:30 - 15:30", color: "bg-emerald-500" },
  ],
  setSchedule: (items) => set({ schedule: items }),
}));

export default useDashboardStore;