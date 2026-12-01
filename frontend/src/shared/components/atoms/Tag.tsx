import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TagVariant = "outline" | "accent";

const variantClasses: Record<TagVariant, string> = {
  outline:
    "border border-line-strong bg-white px-3 py-1.5 text-[13px] font-medium text-ink-secondary",
  accent:
    "bg-rose/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand",
};

export type TagProps = ComponentProps<"span"> & {
  variant?: TagVariant;
};

export function Tag({ variant = "outline", className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
