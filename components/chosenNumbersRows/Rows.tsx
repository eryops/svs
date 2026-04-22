import { Card } from "../ui/Card";
import { RowItem } from "./RowItem";

type RowProps = {
  numbers: number[];
};

export function Row({ numbers }: RowProps) {
  const slots = Array.from({ length: 10 }, (_, i) => numbers[i] ?? null);

  return (
    <Card>
      {slots.map((number, index) => (
        <RowItem key={index} number={number} />
      ))}
    </Card>
  );
}
