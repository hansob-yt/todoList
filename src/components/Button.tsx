import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  background?: "red" | "green" | "blue";
};

export default function Button({
  background = "red",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    " h-10 rounded-md font-[500] shadow-sm disabled:opacity-50 disabled:cursor-default cursor-pointer ";

  const backgrounds: Record<string, string> = {
    red: "bg-red-300",
    green: "bg-green-300",
    blue: "bg-blue-300",
  };
  return (
    <button
      className={`${base} ${backgrounds[background]} p-2 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
