"use client";

import { NumbersCard } from "@/components/board/NumbersCard";
import { RowList } from "@/components/chosenNumbersRows/RowList";

export default function GamePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-mauve-800">
      <main>
        <div className="grid gap-5 grid-cols-2 text-cyan-500 min-w-3xs min-h-36">
          <NumbersCard />
          <RowList />
        </div>
      </main>
    </div>
  );
}
