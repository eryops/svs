"use client";

import { NumbersBoard } from "@/components/board/NumbersBoard";
import { RowList } from "@/components/chosenNumbersRows/RowList";
import { Button } from "@/components/ui/Button";
import { useBoardStore } from "@/store/boardStore";
import { GAME_CONFIG } from "@/config/gameConfig";
import { Card } from "@/components/ui/Card";

export default function GamePage() {
  const randomizeNumbers = useBoardStore((state) => state.randomizeNumbers);
  const resetNumbersBoard = useBoardStore((state) => state.resetNumbersBoard);
  const addRow = useBoardStore((state) => state.addRow);
  const getCorrectRow = useBoardStore((state) => state.getCorrectRow);
  const resetGame = useBoardStore((state) => state.resetGame);

  const numberOfRows = useBoardStore((state) => state.rows.length);
  const lockedFillsRow = useBoardStore(
    (state) => state.lockedNumbers.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT,
  );
  const selectedNumbersEmpty = useBoardStore(
    (state) => state.selectedNumbers.length === 0,
  );
  const rowsMaxedOut = useBoardStore(
    (state) => state.rows.length >= GAME_CONFIG.MAX_NUMBERS_TO_SELECT,
  );
  const isCheckingResults = useBoardStore((state) => state.isCheckingResults);
  const correctRow = useBoardStore((state) => state.correctRow);

  return (
    <div className="min-h-screen flex items-center justify-center bg-mauve-800">
      <main>
        <div className="grid gap-5 grid-cols-2 text-cyan-500 min-w-3xs min-h-36">
          {correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ||
          isCheckingResults ? (
            <div data-testid="game-page--correct-row">
              <Card>
                {`Rätt rad: ${correctRow.length ? correctRow.join(", ") : "hämtas..."}`}
              </Card>
            </div>
          ) : (
            <div data-testid="game-page--numbers-board">
              <NumbersBoard />
            </div>
          )}
          <RowList data-testid="game-page--row-list" />
        </div>

        <div className="flex pt-5 justify-between ml-4 mr-4">
          <div className="flex gap-4">
            <Button
              onClick={randomizeNumbers}
              disabled={
                lockedFillsRow ||
                correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ||
                isCheckingResults
              }
              data-testid="game-page--randomize-button"
            >
              Slumpa
            </Button>

            <Button
              onClick={resetNumbersBoard}
              disabled={
                selectedNumbersEmpty ||
                correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ||
                isCheckingResults
              }
            >
              Rensa
            </Button>
          </div>

          <div className="flex gap-4">
            {/* If we have corrected the row we can restart the game, if not we can check the results */}
            {correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ? (
              <Button
                onClick={resetGame}
                className={`${isCheckingResults ?? "animate-spin"}`}
              >
                Spela igen
              </Button>
            ) : (
              <Button
                onClick={getCorrectRow}
                disabled={
                  correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ||
                  isCheckingResults
                }
                data-testid="game-page--check-results-button"
              >
                {isCheckingResults ? "Rätter..." : "Rätta"}
              </Button>
            )}
            <Button
              onClick={addRow}
              disabled={
                rowsMaxedOut ||
                correctRow.length === GAME_CONFIG.MAX_NUMBERS_TO_SELECT ||
                isCheckingResults ||
                numberOfRows === GAME_CONFIG.MAX_NUMBER_ROWS
              }
              data-testid="game-page--add-row-button"
              className="ml-auto"
            >
              Lägg till rad
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
