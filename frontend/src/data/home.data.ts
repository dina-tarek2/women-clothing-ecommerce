import { ROUTES } from "@/config/routes";
import type { HeroSectionProps } from "@/features/home/types/home.types";

export const heroContent: HeroSectionProps = {
  tag: "Mid-season sale — 20% off selected styles",
  title: "Modest fashion that looks nothing like a compromise",
  description:
    "Abayas, dresses, blouses and hijab scarves cut to cover your hair, neck and shape — loose rather than clingy, in fabrics that are opaque on their own. New pieces every two weeks.",
  primaryCta: { label: "Shop new in", href: ROUTES.shop },
  secondaryCta: { label: "Shop the sale", href: ROUTES.sale },
  image: {
    src: "/images/hero.jpg",
    alt: "Three women wearing modest abayas and hijabs against a sandstone wall",
  },
};