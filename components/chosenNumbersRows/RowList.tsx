import { useBoardStore } from "@/store/boardStore";
import { Row } from "./Row";
import { Card } from "../ui/Card";

export function RowList() {
  const numbers = useBoardStore((state) => state.selectedNumbers);

  return (
    <Card>
      <Row numbers={numbers} active />
    </Card>
  );
}
