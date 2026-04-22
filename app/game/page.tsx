"use client";

import { NumberButton } from "@/components/board/NumberButton";
import { useState } from "react";

export default function GamePage() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-mauve-800">
      <main className="rounded-lg grid grid-cols-2 bg-mauve-900 px-3 py-2 text-cyan-500 min-w-3xs min-h-36">
        <div>
          {/* Testing my button */}
          <NumberButton
            value={1}
            isSelected={selected}
            isDisabled={false}
            onClick={() => {
              setSelected(!selected);
            }}
          />
        </div>
        <div>Då</div>
      </main>
    </div>
  );
}
