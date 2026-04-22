import { create } from "zustand";

type BoardState = {
  selectedNumbers: number[];
  lockedNumbers: number[]; // lockedNumbers are used to keep track of what numbers are manually selected by the user
  toggleNumber: (number: number) => void;
  resetNumbersCard: () => void;
};

export const useBoardStore = create<BoardState>((set, get) => ({
  selectedNumbers: [],
  lockedNumbers: [],

  toggleNumber: (number) => {
    const { selectedNumbers, lockedNumbers } = get();
    const isSelected = selectedNumbers.includes(number);

    if (isSelected) {
      // Remove the number from the selectedNumbers array
      set({
        selectedNumbers: selectedNumbers.filter((num) => num !== number),
        lockedNumbers: lockedNumbers.filter((num) => num !== number),
      });
    } else {
      // Add the number to the selectedNumbers array if there are less than 10 selected numbers in sorted order
      if (selectedNumbers.length < 10) {
        set({
          selectedNumbers: [...selectedNumbers, number].sort((a, b) => a - b),
          lockedNumbers: [...lockedNumbers, number].sort((a, b) => a - b),
        });
      }
    }
  },

  resetNumbersCard: () => set({ selectedNumbers: [], lockedNumbers: [] }),
}));
