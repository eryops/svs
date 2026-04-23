type RowItemProps = {
  number: number | null; // Allow null for empty slots
  className?: string; // Optional className for styling
};

export function RowItem({ number, className }: RowItemProps) {
  return (
    <div
      className={`flex items-center 
        justify-center 
        text-black 
        w-10 h-10 
        rounded-lg 
        ${number ? "bg-yellow-300" : "bg-yellow-200"}
        ${className}`}
    >
      {number ?? ""}
    </div>
  );
}
