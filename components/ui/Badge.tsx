import { HTMLAttributes } from "react";
import type { Channel } from "@/types/sales";
import { CHANNEL_COLORS, CHANNEL_BG } from "@/types/sales";

type BadgeVariant = "channel" | "success" | "error" | "warning" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  channel?: Channel;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-green-50 text-green-700",
  error:   "bg-red-50 text-red-700",
  warning: "bg-orange-50 text-orange-700",
  neutral: "bg-gray-100 text-gray-600",
  channel: "",
};

export default function Badge({ variant = "neutral", channel, children, className = "", style, ...props }: BadgeProps) {
  const channelStyle =
    variant === "channel" && channel
      ? { backgroundColor: CHANNEL_BG[channel], color: CHANNEL_COLORS[channel] }
      : {};

  return (
    <span
      className={["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", variantStyles[variant], className].join(" ")}
      style={{ ...channelStyle, ...style }}
      {...props}
    >
      {channel && variant === "channel" && (
        <span className="w-1.5 h-1.5 rounded-full mr-1.5 inline-block" style={{ backgroundColor: CHANNEL_COLORS[channel] }} />
      )}
      {children ?? channel}
    </span>
  );
}
