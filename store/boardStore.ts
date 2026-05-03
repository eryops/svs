import { GAME_CONFIG } from "@/config/gameConfig";
import { create } from "zustand";
import { useGameStateStore } from "./gameState";

type SavedRow = {
  selectedNumbers: number[];
  lockedNumbers: number[];
  correctNumbers?: number[]; // correctNumbers is used to store the correct numbers for each row when the results are checked
};

type BoardState = {
  rows: SavedRow[];
  activeRowIndex: number;
  selectedNumbers: number[];
  lockedNumbers: number[]; // lockedNumbers are used to keep track of what numbers are manually selected by the user

  correctRow: number[]; // The correct row for the current game after checking the result

  setActiveRow: (index: number) => void;
  addRow: () => void;
  removeRow: (index: number) => void;
  syncActiveRow: () => void; // syncActiveRow is used to update the current active row with the right numbers

  toggleNumber: (number: number) => void;
  randomizeNumbers: () => void;
  resetNumbersBoard: () => void;

  getCorrectRow: () => void;

  resetGame: () => void;
};

export const useBoardStore = create<BoardState>((set, get) => ({
  rows: [{ selectedNumbers: [], lockedNumbers: [] }], // Initialize with one empty row
  activeRowIndex: 0,
  selectedNumbers: [],
  lockedNumbers: [],
  correctRow: [],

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

    get().syncActiveRow(); // Sync the active row with the updated selected and locked numbers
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

      // Update the selectedNumbers with the newly randomized numbers, sorted in order
      set({
        selectedNumbers: [...lockedNumbers, ...randomNumbers].sort(
          (a, b) => a - b,
        ),
      });
      get().syncActiveRow(); // Sync the active row with the updated selected numbers
    }
  },

  resetNumbersBoard: () => {
    set({ selectedNumbers: [], lockedNumbers: [] });
    get().syncActiveRow();
    useGameStateStore.setState({ gameState: "selecting" }); // Reset the game state to "selecting" when the numbers board is reset
  },

  // Sets the active row index and updates the selected and locked numbers for the numbers board to match the selected row.
  setActiveRow: (index: number) => {
    const { rows, syncActiveRow } = get();

    syncActiveRow(); // Sync the current active row with the selected and locked numbers before changing the active row
    const row = rows[index];

    set({
      selectedNumbers: row.selectedNumbers,
      lockedNumbers: row.lockedNumbers,
      activeRowIndex: index,
    });
  },

  // Sync the current active row with the selected and locked numbers.
  syncActiveRow: () => {
    const { rows, activeRowIndex, selectedNumbers, lockedNumbers } = get();
    const newRows = [...rows];
    newRows[activeRowIndex] = { selectedNumbers, lockedNumbers };
    set({ rows: newRows });
  },

  // Adds a new row to the rows array if there are less than MAX_NUMBER_ROWS rows and sets the active row index to the newly added row.
  // Resets the selected and locked numbers to empty arrays for the new row.
  addRow: () => {
    const { rows } = get();

    if (rows.length < GAME_CONFIG.MAX_NUMBER_ROWS) {
      set({
        rows: [...rows, { selectedNumbers: [], lockedNumbers: [] }],
        selectedNumbers: [],
        lockedNumbers: [],
        activeRowIndex: rows.length, // Set the active row index to the newly added row
      });
    }
  },

  // Removes a row from the rows array but leaves one but resets the row if it is the last one.
  removeRow: (index: number) => {
    const { rows, activeRowIndex } = get();

    if (rows.length > 1) {
      const newRows = rows.filter((_, i) => i !== index);

      set({
        rows: newRows,
        activeRowIndex: activeRowIndex === index ? 0 : activeRowIndex - 1, // If the active row is the removed row, set the active row index to 0, otherwise decrement it by 1 to account for the removed row
        selectedNumbers:
          activeRowIndex === index
            ? newRows[0].selectedNumbers
            : get().selectedNumbers,
        lockedNumbers:
          activeRowIndex === index
            ? newRows[0].lockedNumbers
            : get().lockedNumbers,
      });
    } else {
      set({
        rows: [{ selectedNumbers: [], lockedNumbers: [] }],
        selectedNumbers: [],
        lockedNumbers: [],
        activeRowIndex: 0,
      });
    }
    get().syncActiveRow();
  },

  // Mocks an api call and sets a correct row that are randomly generated and then compares it with rows that have MAX_NUMBERS_TO_SELECT numbers selected
  getCorrectRow: async () => {
    const { rows } = get();

    useGameStateStore.setState({ gameState: "checking" }); // Set the game state to "checking" when the results are being checked

    // Simulate an API call delay
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // Generate a random correct row with MAX_NUMBERS_TO_SELECT numbers between 1 and NUMBER_RANGE_TO_CHOOSE_FROM, sorted in order
    const correctRow = Array.from(
      { length: GAME_CONFIG.MAX_NUMBERS_TO_SELECT },
      () =>
        Math.floor(Math.random() * GAME_CONFIG.NUMBER_RANGE_TO_CHOOSE_FROM) + 1,
    ).sort((a, b) => a - b);

    // Update each row with there correct numbers
    const newRows = rows.map((row) => {
      const correctNumbers = row.selectedNumbers.filter((number) =>
        correctRow.includes(number),
      );
      return { ...row, correctNumbers };
    });

    // Update the correctRow in the state
    set({ correctRow, rows: newRows });
    useGameStateStore.setState({ gameState: "showingResults" }); // Set the game state to "showingResults" when the results are displayed
  },

  resetGame: () => {
    set({
      rows: [{ selectedNumbers: [], lockedNumbers: [] }],
      activeRowIndex: 0,
      selectedNumbers: [],
      lockedNumbers: [],
      correctRow: [],
    });
    useGameStateStore.setState({ gameState: "selecting" }); // Reset the game state to "selecting" when the game is reset
  },
}));
