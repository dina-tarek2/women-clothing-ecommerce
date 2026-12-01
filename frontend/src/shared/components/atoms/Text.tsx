import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextSize = "sm" | "md" | "lg";

type TextTone = "default" | "secondary" | "muted";

const sizeClasses: Record<TextSize, string> = {
  sm: "text-[13px] leading-relaxed",
  md: "text-[15px] leading-relaxed",
  lg: "text-[17px] leading-relaxed md:text-lg",
};

const toneClasses: Record<TextTone, string> = {
  default: "text-ink",
  secondary: "text-ink-secondary",
  muted: "text-muted",
};

export type TextProps = ComponentProps<"p"> & {
  size?: TextSize;
  tone?: TextTone;
};

export function Text({
  size = "md",
  tone = "default",
  className,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "font-sans",
        sizeClasses[size],
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
