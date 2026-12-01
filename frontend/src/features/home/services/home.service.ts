import { heroContent } from "@/data/home.data";
import { HeroSectionProps } from "../types/home.types";

export async function getHeroContent(): Promise<HeroSectionProps>  {
    return heroContent;
}