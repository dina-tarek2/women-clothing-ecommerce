import { getHeroContent } from "@/features/home/services/home.service";
import { HeroSection } from "@/shared/components/organisms/HeroSection";

const Homepage = async () => {
  const heroData = await getHeroContent();

  return (
    <HeroSection {...heroData}/>
  );
};

export default Homepage;
