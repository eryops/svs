type RowItemProps = {
  number?: number;
};

export function RowItem({ number }: RowItemProps) {
  return (
    <div
      className={`flex items-center 
        justify-center 
        text-black 
        w-10 h-10 
        rounded-lg 
        bg-pink-400
        ${number ?? "opacity-75"}`}
    >
      {number}
    </div>
  );
}
