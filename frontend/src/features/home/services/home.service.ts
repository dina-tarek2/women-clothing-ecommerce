import { heroContent, promiseContent } from "@/data/home.data";
import { HeroSectionProps, PromiseContent } from "../types/home.types";

export async function getHeroContent(): Promise<HeroSectionProps>  {
    return heroContent;
}

export async function getPromiseContent(): Promise<PromiseContent> {
  return promiseContent;
}