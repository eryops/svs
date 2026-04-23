type RowItemProps = {
  number: number | null; // Allow null for empty slots
  className?: string;
  correct?: boolean; // indicate if the number is correct (used for result checking)
};

export function RowItem({ number, className, correct }: RowItemProps) {
  return (
    <div
      className={`flex items-center 
        justify-center 
        text-black 
        w-10 h-10 
        rounded-lg 
        ${correct ? "bg-green-500" : number ? "bg-yellow-300" : "bg-yellow-200"}
        ${className}`}
    >
      {number ?? ""}
    </div>
  );
}
