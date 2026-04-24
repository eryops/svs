type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  rest?: React.ButtonHTMLAttributes<HTMLButtonElement>;
};

export function Button({
  children,
  onClick,
  disabled = false,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 
        rounded 
        transition-colors 
        bg-cyan-600 
        ${disabled ? "opacity-50 " : "cursor-pointer hover:bg-cyan-500"}
        ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
