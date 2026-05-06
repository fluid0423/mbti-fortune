import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { MMKV } from "react-native-mmkv";
import type { MBTIType } from "../constants/mbti";

const storage = new MMKV({ id: "mbti-fortune-store" });

const mmkvStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => storage.delete(name),
};

interface MBTIState {
  selectedType: MBTIType | null;
  setSelectedType: (type: MBTIType) => void;
}

export const useMBTIStore = create<MBTIState>()(
  persist(
    (set) => ({
      selectedType: null,
      setSelectedType: (type) => set({ selectedType: type }),
    }),
    {
      name: "mbti-store",
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
