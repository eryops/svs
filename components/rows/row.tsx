import { RowItem } from "./rowItem";

type RowProps = {
  numbers: number[];
};

export function Row({ numbers }: RowProps) {
  const slots = Array.from({ length: 10 }, (_, i) => numbers[i] ?? null);

  return (
    <div className="grid grid-cols-10 gap-2 bg-mauve-900 rounded-lg p-4">
      {slots.map((number, index) => (
        <RowItem key={index} number={number} />
      ))}
    </div>
  );
}
