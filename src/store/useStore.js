import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useStore = create(
    persist(
        (set) => ({
            stamps: [],
            addStamp: (stampId) => set((state) => ({ stamps: [...state.stamps, stampId] })),
        }),
        {
            name: 'bbibik-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
