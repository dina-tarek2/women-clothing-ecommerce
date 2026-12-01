import { Heading } from "@/shared/components/atoms/Heading";
import { LinkButton } from "@/shared/components/atoms/LinkButton";
import { Tag } from "@/shared/components/atoms/Tag";
import { Text } from "@/shared/components/atoms/Text";
import { cn } from "@/lib/utils";
import { Icon } from "../atoms/Icons";

export type HeroContentBlockProps = {
  tag: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export function HeroContentBlock({
  tag,
  title,
  description,
  primaryCta,
  secondaryCta,
}: HeroContentBlockProps) {
  return (
    <div
      className={cn(
        "flex max-w-lg flex-col items-start gap-5 md:gap-6 lg:gap-8",
      )}
    >
      <Tag variant="outline">
        <div className="flex items-center gap-2">
          {tag}
          <Icon name="chevronRight" className="h-3 w-3" />
        </div>
      </Tag>

      <Heading as="h1" size="hero" className="max-w-lg">
        {title}
      </Heading>

      <Text size="lg" tone="secondary" className="max-w-md">
        {description}
      </Text>

      <div className="flex flex-wrap gap-3">
        <LinkButton href={primaryCta.href} variant="primary" size="lg">
          {primaryCta.label}
        </LinkButton>
        <LinkButton href={secondaryCta.href} variant="secondary" size="lg">
          {secondaryCta.label}
        </LinkButton>
      </div>
    </div>
  );
}
