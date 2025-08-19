import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { devtools } from 'zustand/middleware';

const useFishStore = create(
  devtools(
    persist(
      (set) => ({
        fish: 1,
        increaseFish: () => set((state) => ({ fish: state.fish + 1 })),
        decreaseFish: () => set((state) => ({ fish: state.fish - 1 })),
      }),
      {
        name: 'fish-storage',
        storage: createJSONStorage(() => sessionStorage),
      }
    )
  )
)

export default useFishStore;
