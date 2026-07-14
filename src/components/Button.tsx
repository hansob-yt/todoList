import type { ButtonHTMLAttributes } from "react";

// تعریف دقیق‌تر و امن‌تر انواع پس‌زمینه دکمه
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "red" | "green" | "blue" | "dark" | "outline";
};

export default function Button({
  variant = "dark", // پیش‌فرض را روی تم تیره پروژه می‌گذاریم
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg font-medium text-sm shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    red: "bg-red-500 hover:bg-red-600 text-white",
    green: "bg-green-500 hover:bg-green-600 text-white",
    blue: "bg-blue-500 hover:bg-blue-600 text-white",
    dark: "bg-gray-900 hover:bg-gray-800 text-white",
    outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-700",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
