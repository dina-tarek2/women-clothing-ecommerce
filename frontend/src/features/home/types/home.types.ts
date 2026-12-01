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
  image: {src: string; alt: string};
};
