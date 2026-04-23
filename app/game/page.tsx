"use client";

import { NumbersBoard } from "@/components/board/NumbersBoard";
import { RowList } from "@/components/chosenNumbersRows/RowList";
import { Button } from "@/components/ui/Button";
import { useBoardStore } from "@/store/boardStore";
import { GAME_CONFIG } from "@/config/gameConfig";

export default function GamePage() {
  const randomizeNumbers = useBoardStore((state) => state.randomizeNumbers);
  const resetNumbersBoard = useBoardStore((state) => state.resetNumbersBoard);
  const addRow = useBoardStore((state) => state.addRow);

  const lockedFillsRow = useBoardStore(
    (state) => state.lockedNumbers.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT,
  );
  const selectedNumbersEmpty = useBoardStore(
    (state) => state.selectedNumbers.length === 0,
  );
  const rowsMaxedOut = useBoardStore(
    (state) => state.rows.length >= GAME_CONFIG.MAX_NUMBERS_TO_SELECT,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-mauve-800">
      <main>
        <div className="grid gap-5 grid-cols-2 text-cyan-500 min-w-3xs min-h-36">
          <NumbersBoard />
          <RowList />
        </div>
        <div className="flex pt-5 pl-4 gap-4">
          <Button onClick={randomizeNumbers} disabled={lockedFillsRow}>
            Slumpa
          </Button>
          <Button onClick={resetNumbersBoard} disabled={selectedNumbersEmpty}>
            Rensa
          </Button>
          <Button onClick={addRow} disabled={rowsMaxedOut} className="ml-auto">
            Lägg till rad
          </Button>
        </div>
      </main>
    </div>
  );
}
