import { RowItem } from "./RowItem";

type RowProps = {
  numbers: number[];
  active?: boolean;
};

export function Row({ numbers, active }: RowProps) {
  const slots = Array.from({ length: 10 }, (_, i) => numbers[i] ?? null);

  return (
    <div className={`grid grid-cols-10 gap-2 ${!active && "opacity-50"}`}>
      {slots.map((number, index) => (
        <RowItem key={index} number={number} />
      ))}
    </div>
  );
}
