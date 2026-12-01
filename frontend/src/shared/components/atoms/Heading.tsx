import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3";
type HeadingSize = "hero" | "section" | "card";

const sizeClasses: Record<HeadingSize, string> = {
  hero: "text-[36px] leading-[1.1] md:text-[48px] lg:text-[60px]",
  section: "text-[30px] leading-tight md:text-[40px]",
  card: "text-xl leading-snug md:text-2xl",
};

export type HeadingProps = ComponentProps<"h2"> & {
  as?: HeadingLevel;
  size?: HeadingSize;
};

export function Heading({
  as: Element = "h2",
  size = "section",
  className,
  ...props
}: HeadingProps) {
  return (
    <Element
      className={cn(
        "font-display font-normal text-ink",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}