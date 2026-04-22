"use client";

import { NumberButton } from "./NumberButton";

export function NumbersCard() {
  const selected = [];
  const numbers = Array.from({ length: 50 }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-10 gap-2 bg-mauve-900 rounded-lg p-4">
      {numbers.map((number) => {
        const isSelected = false;
        const isDisabled = selected.length > 9 && !isSelected;

        return (
          <NumberButton
            key={number}
            value={number}
            isSelected={isSelected}
            isDisabled={isDisabled}
            onClick={() => {}}
          />
        );
      })}
    </div>
  );
}
