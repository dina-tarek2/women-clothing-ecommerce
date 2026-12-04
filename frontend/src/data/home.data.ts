import { ROUTES } from "@/config/routes";
import type { HeroSectionProps, PromiseSectionProps, WhyShopSectionProps } from "@/features/home/types/home.types";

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


export const promiseContent: PromiseSectionProps = {
  tag: "The Eshraqa Promise",
  title: "Cut to cover, made to be trusted",
  description:
    "You should never have to check yourself twice in an Eshraqa piece. Every garment is made from fabric that is opaque on its own or fully lined, cut away from the body rather than gripping it, and finished with a neckline that stays closed. If a fabric can't promise that, it doesn't make the piece.",
  features: [
    {
      icon: "layers",
      text: "Opaque or fully lined — no thin fabric, and nothing visible underneath.",
    },
    {
      icon: "moveDiagonal",
      text: "Cut loose through the waist and hips, never tight and never clinging.",
    },
    {
      icon: "shirt",
      text: "Higher necklines and closed fronts, so your neck and hair stay covered.",
    },
    {
      icon: "ruler",
      text: "Every product page states the exact length, and long options reach the ankle.",
    },
  ],
  cta: { label: "Shop the collection", href: ROUTES.shop },
  image: {
    src: "/images/promise.jpg",
    alt: "Close-up of a hand holding the hem of a beige abaya",
  },
};


export const whyShopContent: WhyShopSectionProps = {
  tag: "Why shop with us",
  title: "Ordering from Eshraqa is simple",
  description:
    "Clear delivery times, easy returns, the payment methods you already use, and a real person to ask about sizing.",
  features: [
    {
      icon: "truck",
      title: "2–4 day delivery",
      description:
        "Dispatched from Cairo within 24 hours. Free delivery on orders over EGP 1,500.",
    },
    {
      icon: "returns",
      title: "14-day returns",
      description:
        "If a piece doesn't fit the way you hoped, send it back within 14 days for a refund or an exchange.",
    },
    {
      icon: "creditCard",
      title: "Pay your way",
      description:
        "Card, wallet, instalments with ValU, or cash on delivery — whichever you already use.",
    },
    {
      icon: "headset",
      title: "Real help with sizing",
      description:
        "Message us on WhatsApp with your usual measurements and we'll tell you which size to take.",
    },
  ],
};