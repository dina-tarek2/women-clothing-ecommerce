import { Heading } from "@/shared/components/atoms/Heading";
import { Icon, type IconName } from "@/shared/components/atoms/Icon";
import { Text } from "@/shared/components/atoms/Text";
import { cn } from "@/lib/utils";

export type FeatureCardProps = {
  icon: IconName;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn("flex flex-col items-center gap-6 text-center", className)}
    >
      <div className="flex size-12 items-center justify-center rounded-xl border border-rose/20 bg-rose-50 text-brand">
        <Icon name={icon} />
      </div>

      <div className="flex flex-col items-center gap-3">
        <Heading as="h3" size="card">
          {title}
        </Heading>

        <Text
          size="md"
          tone="secondary"
          weight="medium"
          className="max-w-[280px]"
        >
          {description}
        </Text>
      </div>
    </div>
  );
}
