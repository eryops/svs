import { GAME_CONFIG } from "@/config/gameConfig";
import { create } from "zustand";

type BoardState = {
  selectedNumbers: number[];
  lockedNumbers: number[]; // lockedNumbers are used to keep track of what numbers are manually selected by the user
  toggleNumber: (number: number) => void;
  randomizeNumbers: () => void;
  resetNumbersBoard: () => void;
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
      // Add the number to the selectedNumbers array if there are less than MAX_NUMBERS_TO_SELECT selected numbers in sorted order
      if (selectedNumbers.length < GAME_CONFIG.MAX_NUMBERS_TO_SELECT) {
        set({
          selectedNumbers: [...selectedNumbers, number].sort((a, b) => a - b),
          lockedNumbers: [...lockedNumbers, number].sort((a, b) => a - b),
        });
      }
    }
  },

  randomizeNumbers: () => {
    const lockedNumbers = get().lockedNumbers;
    const numbersToRandomize =
      GAME_CONFIG.MAX_NUMBERS_TO_SELECT - lockedNumbers.length;

    if (numbersToRandomize > 0) {
      // Create an array of available numbers that are not locked
      const availableNumbers = Array.from(
        { length: GAME_CONFIG.NUMBER_RANGE_TO_CHOOSE_FROM },
        (_, i) => i + 1,
      ).filter((number) => !lockedNumbers.includes(number));

      // Shuffle the available numbers and take the first 'numbersToRandomize' numbers
      const randomNumbers = availableNumbers
        .sort(() => Math.random() - 0.5)
        .slice(0, numbersToRandomize);

      // Update the selectedNumbers with the locked numbers and the newly randomized numbers, sorted in order
      set({
        selectedNumbers: [...lockedNumbers, ...randomNumbers].sort(
          (a, b) => a - b,
        ),
      });
    }
  },

  resetNumbersBoard: () => set({ selectedNumbers: [], lockedNumbers: [] }),
}));
