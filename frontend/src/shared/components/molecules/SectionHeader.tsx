import { Heading } from "@/shared/components/atoms/Heading";
import { Tag } from "@/shared/components/atoms/Tag";
import { Text } from "@/shared/components/atoms/Text";
import { cn } from "@/lib/utils";

type SectionHeaderAlign = "start" | "center";

const alignClasses: Record<SectionHeaderAlign, string> = {
  start: "items-start text-start",
  center: "items-center text-center",
};

export type SectionHeaderProps = {
  tag: string;
  title: string;
  description: string;
  align?: SectionHeaderAlign;
  className?: string;
};

export function SectionHeader({
  tag,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:gap-6",
        alignClasses[align],
        className,
      )}
    >
      <Tag variant="accent">{tag}</Tag>

      <Heading as="h2" size="section" className="max-w-2xl">
        {title}
      </Heading>

      <Text size="lg" tone="secondary" weight="light" className="max-w-[720px]">
        {description}
      </Text>
    </div>
  );
}
