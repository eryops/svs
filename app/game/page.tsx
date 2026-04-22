"use client";

import { NumbersCard } from "@/components/board/NumbersCard";

export default function GamePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-mauve-800">
      <main className="grid gap-5 grid-cols-2 text-cyan-500 min-w-3xs min-h-36">
        <div>
          <NumbersCard />
        </div>
        <div>Då</div>
      </main>
    </div>
  );
}
