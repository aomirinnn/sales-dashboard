import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: boolean;
}

export default function Card({ children, className = "", padding = true, ...props }: CardProps) {
  return (
    <div
      className={["bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#E0E0E0]", padding ? "p-6" : "", className].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
