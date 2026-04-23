import { RowItem } from "./RowItem";

type RowProps = {
  numbers: number[];
  active?: boolean;
  correctNumbers?: number[]; // correctNumbers is used to indicate which numbers are correct when the results are checked
  onClick?: () => void;
  onRemove?: () => void;
};

export function Row({
  numbers,
  active,
  correctNumbers,
  onClick,
  onRemove,
}: RowProps) {
  const slots = Array.from({ length: 10 }, (_, i) => numbers[i] ?? null);

  return (
    <div
      className={`grid grid-cols-11 cursor-pointer gap-2 mb-2 `}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {slots.map((number, index) => (
        <RowItem
          key={index}
          number={number}
          className={`${!active && "opacity-50"}`}
          correct={correctNumbers?.includes(number)}
        />
      ))}
      {onRemove && !correctNumbers?.length && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="text-red-500 hover:text-red-700 transition-colors rounded-full w-10 h-10 flex items-center justify-center cursor-pointer"
          aria-label="Ta bort rad"
        >
          X
        </button>
      )}
      {correctNumbers?.length && (
        <div className="text-green-500 font-bold flex items-center justify-center h-10">
          {correctNumbers.length} rätt
        </div>
      )}
    </div>
  );
}
