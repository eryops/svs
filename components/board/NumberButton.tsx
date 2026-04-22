type NumberButtonProps = {
  value: number;
  isSelected: boolean;
  isDisabled: boolean;
  onClick: () => void;
};

export function NumberButton({
  value,
  isSelected,
  isDisabled,
  onClick,
}: NumberButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        flex items-center justify-center text-black
        w-10 h-10 rounded-lg
        transition-colors border-2
        ${isSelected ? "bg-pink-400 border-pink-500" : "bg-pink-300"}
        ${isDisabled ? "opacity-40 cursor-not-allowed" : "hover:bg-pink-300 cursor-pointer"}
      `}
      aria-pressed={isSelected}
    >
      {value}
    </button>
  );
}
