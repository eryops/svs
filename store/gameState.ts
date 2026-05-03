import { create } from "zustand";

type GameState = "selecting" | "checking" | "showingResults";

type GameStateStore = {
  gameState: GameState;
  setGameState: (state: GameState) => void;
};

export const useGameStateStore = create<GameStateStore>((set) => ({
  gameState: "selecting" as const,
  setGameState: (state: GameState): void => set({ gameState: state }),
}));
