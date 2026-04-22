import { create } from "zustand";

type BoardState = {
  selectedNumbers: number[];
  toggleNumber: (number: number) => void;
  resetNumbersCard: () => void;
};

export const useBoardStore = create<BoardState>((set, get) => ({
  selectedNumbers: [],

  toggleNumber: (number) => {
    const { selectedNumbers } = get();
    const isSelected = selectedNumbers.includes(number);

    if (isSelected) {
      // Remove the number from the selectedNumbers array
      set({
        selectedNumbers: selectedNumbers.filter((num) => num !== number),
      });
    } else {
      // Add the number to the selectedNumbers array if there are less than 10 selected numbers in sorted order
      if (selectedNumbers.length < 10) {
        set({
          selectedNumbers: [...selectedNumbers, number].sort((a, b) => a - b),
        });
      }
    }
  },

  resetNumbersCard: () => set({ selectedNumbers: [] }),
}));
