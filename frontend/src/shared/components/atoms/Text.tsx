import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextSize = "sm" | "md" | "lg";

type TextTone = "default" | "secondary" | "muted";

type TextWeight = "light" | "normal" | "medium";

const sizeClasses: Record<TextSize, string> = {
  sm: "text-[13px] leading-snug",
  md: "text-[15px] leading-snug",
  lg: "text-[17px] leading-normal lg:text-[18px]",
};

const toneClasses: Record<TextTone, string> = {
  default: "text-ink",
  secondary: "text-ink-secondary",
  muted: "text-muted",
};

const weightClasses: Record<TextWeight, string> = {
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
};

export type TextProps = ComponentProps<"p"> & {
  size?: TextSize;
  tone?: TextTone;
  weight?: TextWeight;
};

export function Text({
  size = "md",
  tone = "default",
  weight = "normal",
  className,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "font-sans",
        "font-medium",
        sizeClasses[size],
        toneClasses[tone],
        weightClasses[weight],
        className,
      )}
      {...props}
    />
  );
}
