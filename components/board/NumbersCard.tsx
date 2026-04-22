"use client";

import { useBoardStore } from "@/store/boardStore";
import { NumberButton } from "./NumberButton";
import { Card } from "../ui/Card";

export function NumbersCard() {
  const numbers = Array.from({ length: 50 }, (_, i) => i + 1);

  const selected = useBoardStore((state) => state.selectedNumbers);
  const toggleNumber = useBoardStore((state) => state.toggleNumber);

  return (
    <Card className="grid grid-cols-10 gap-2 ">
      {numbers.map((number) => {
        const isSelected = selected.includes(number);
        const isDisabled = selected.length > 9 && !isSelected;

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
