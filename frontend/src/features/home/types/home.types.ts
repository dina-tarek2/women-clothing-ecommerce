import type { IconName } from "@/shared/components/atoms/Icon";

//Hero Section
export type HeroSectionProps = {
  tag: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  image: { src: string; alt: string };
};
// Promise section
export type PromiseFeature = {
  icon: IconName;
  text: string;
};

export type PromiseSectionProps = {
  tag: string;
  title: string;
  description: string;
  features: PromiseFeature[];
  cta: { label: string; href: string };
  image: { src: string; alt: string };
};

//why shop us section 
export type WhyShopFeature = {
  icon: IconName;
  title: string;
  description: string;
};

export type WhyShopSectionProps = {
  tag: string;
  title: string;
  description: string;
  features: WhyShopFeature[];
};
