import { Heading } from "@/shared/components/atoms/Heading";
import { Icon, type IconName } from "@/shared/components/atoms/Icon";
import { LinkButton } from "@/shared/components/atoms/LinkButton";
import { Tag } from "@/shared/components/atoms/Tag";
import { Text } from "@/shared/components/atoms/Text";
import { cn } from "@/lib/utils";

export type PromiseFeatureItem = {
  icon: IconName;
  text: string;
};

export type PromiseContentProps = {
  tag: string;
  title: string;
  description: string;
  features: PromiseFeatureItem[];
  cta: { label: string; href: string };
  className?: string;
};

export function PromiseContent({
  tag,
  title,
  description,
  features,
  cta,
  className,
}: PromiseContentProps) {
  return (
    <div
      className={cn(
        "flex max-w-lg flex-col items-start gap-5 md:gap-6 lg:gap-8",
        className,
      )}
    >
      <Tag variant="accent">{tag}</Tag>

      <Heading as="h2" size="section">
        {title}
      </Heading>

      <Text size="md" tone="secondary" className="max-w-md">
        {description}
      </Text>

      <ul className="flex flex-col gap-1 md:gap-2">
        {features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-3">
            <Icon name={feature.icon} className="mt-0.5 size-4 text-brand" />
            <Text size="sm" tone="secondary">
              {feature.text}
            </Text>
          </li>
        ))}
      </ul>

      <LinkButton href={cta.href} variant="primary" size="lg">
        {cta.label}
      </LinkButton>
    </div>
  );
}