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
        w-10 h-10 rounded-full
        transition-colors 
        cursor-pointer
        border-2
        ${isSelected ? "bg-pink-400 border-pink-300" : "bg-pink-500"}
        ${isDisabled ? "opacity-40 cursor-not-allowed" : "hover:bg-pink-300"}
      `}
      aria-pressed={isSelected}
    >
      {value}
    </button>
  );
}
