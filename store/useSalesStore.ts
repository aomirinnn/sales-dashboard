"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SaleRow, ImportRecord, TimeFilter, DateRange } from "@/types/sales";

interface SalesState {
  rows: SaleRow[];
  importHistory: ImportRecord[];
  timeFilter: TimeFilter;
  dateRange: DateRange;
  selectedDate: string;

  setRows: (rows: SaleRow[], record: Omit<ImportRecord, "id" | "imported_at">) => void;
  clearData: () => void;
  setTimeFilter: (filter: TimeFilter) => void;
  setDateRange: (range: DateRange) => void;
  setSelectedDate: (date: string) => void;
  removeImportRecord: (id: string) => void;
}

const today = new Date().toISOString().split("T")[0];

export const useSalesStore = create<SalesState>()(
  persist(
    (set) => ({
      rows: [],
      importHistory: [],
      timeFilter: "weekly",
      dateRange: { from: today, to: today },
      selectedDate: today,

      setRows: (rows, record) =>
        set((state) => {
          const newRecord: ImportRecord = {
            id: crypto.randomUUID(),
            imported_at: new Date().toISOString(),
            filename: record.filename,
            row_count: record.row_count,
          };
          const history = [newRecord, ...state.importHistory].slice(0, 5);
          return { rows, importHistory: history };
        }),

      clearData: () => set({ rows: [], importHistory: [] }),

      setTimeFilter: (timeFilter) => set({ timeFilter }),

      setDateRange: (dateRange) => set({ dateRange }),

      setSelectedDate: (selectedDate) => set({ selectedDate }),

      removeImportRecord: (id) =>
        set((state) => ({
          importHistory: state.importHistory.filter((r) => r.id !== id),
        })),
    }),
    {
      name: "sales-dashboard-data",
    }
  )
);
