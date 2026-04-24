import { useBoardStore } from "@/store/boardStore";
import { Row } from "./Row";
import { Card } from "../ui/Card";

export function RowList() {
  const rows = useBoardStore((state) => state.rows);
  const activeRowIndex = useBoardStore((state) => state.activeRowIndex);
  const setActiveRow = useBoardStore((state) => state.setActiveRow);
  const removeRow = useBoardStore((state) => state.removeRow);

  return (
    <Card>
      {rows.map((row, index) => (
        <div key={index} data-testid={`row-list--row-${index}`}>
          <Row
            numbers={row.selectedNumbers}
            active={index === activeRowIndex}
            correctNumbers={row.correctNumbers}
            onClick={() => setActiveRow(index)}
            onRemove={() => removeRow(index)}
          />
        </div>
      ))}
    </Card>
  );
}
