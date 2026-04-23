"use client";

import { useBoardStore } from "@/store/boardStore";
import { NumberButton } from "./NumberButton";
import { Card } from "../ui/Card";
import { GAME_CONFIG } from "@/config/gameConfig";

export function NumbersBoard() {
  const numbers = Array.from(
    { length: GAME_CONFIG.NUMBER_RANGE_TO_CHOOSE_FROM },
    (_, i) => i + 1,
  );

  const selected = useBoardStore((state) => state.selectedNumbers);
  const toggleNumber = useBoardStore((state) => state.toggleNumber);

  return (
    <Card className="grid grid-cols-10 gap-2 ">
      {numbers.map((number) => {
        const isSelected = selected.includes(number);
        const isDisabled =
          selected.length >= GAME_CONFIG.MAX_NUMBERS_TO_SELECT && !isSelected;

        return (
          <NumberButton
            key={number}
            value={number}
            isSelected={isSelected}
            isDisabled={isDisabled}
            onClick={() => {
              toggleNumber(number);
            }}
          />
        );
      })}
    </Card>
  );
}
