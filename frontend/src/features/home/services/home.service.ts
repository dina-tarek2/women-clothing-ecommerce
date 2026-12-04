import { heroContent, promiseContent, whyShopContent } from "@/data/home.data";
import {
  HeroSectionProps,
  PromiseSectionProps,
  WhyShopSectionProps,
} from "../types/home.types";

export async function getHeroContent(): Promise<HeroSectionProps> {
  return heroContent;
}

export async function getPromiseContent(): Promise<PromiseSectionProps> {
  return promiseContent;
}

export async function getWhyShopContent(): Promise<WhyShopSectionProps> {
  return whyShopContent;
}
