import { Container } from "@/shared/components/atoms/Container";
import type { IconName } from "@/shared/components/atoms/Icon";
import { FeatureCard } from "@/shared/components/molecules/WhyShopFeatureCard";
import { SectionHeader } from "@/shared/components/molecules/SectionHeader";
import { cn } from "@/lib/utils";

export type WhyShopItem = {
  icon: IconName;
  title: string;
  description: string;
};

export type WhyShopSectionProps = {
  tag: string;
  title: string;
  description: string;
  features: WhyShopItem[];
  className?: string;
};

export function WhyShopSection({
  tag,
  title,
  description,
  features,
  className,
}: WhyShopSectionProps) {
  return (
    <section className={cn("bg-sand/10", className)}>
      <Container className="flex flex-col gap-12 py-16 md:gap-16 md:py-20 lg:gap-20 lg:py-28">
        <SectionHeader
          tag={tag}
          title={title}
          description={description}
        />

        <ul className="grid gap-12 sm:grid-cols-2 md:gap-14 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => (
            <li key={feature.title}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}