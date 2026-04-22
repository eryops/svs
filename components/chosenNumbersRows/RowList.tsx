import { useBoardStore } from "@/store/bordStore";
import { Row } from "./Row";

export function RowList() {
  const numbers = useBoardStore((state) => state.selectedNumbers);

  return <Row numbers={numbers} />;
}
