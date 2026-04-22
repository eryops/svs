import { Card } from "../ui/Card";
import { RowItem } from "./RowItem";

type RowProps = {
  numbers: number[];
};

export function Row({ numbers }: RowProps) {
  const slots = Array.from({ length: 10 }, (_, i) => numbers[i] ?? null);

  return (
    <div className="grid grid-cols-10 gap-2 ">
      {slots.map((number, index) => (
        <RowItem key={index} number={number} />
      ))}
    </div>
  );
}
