import { useBoardStore } from "@/store/boardStore";
import { Row } from "./Row";

export function RowList() {
  const numbers = useBoardStore((state) => state.selectedNumbers);

  return <Row numbers={numbers} />;
}
