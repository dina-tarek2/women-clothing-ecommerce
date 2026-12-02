import {
  getHeroContent,
  getPromiseContent,
} from "@/features/home/services/home.service";
import { HeroSection } from "@/shared/components/organisms/HeroSection";
import { PromiseSection } from "@/shared/components/organisms/PromiseSection";

const Homepage = async () => {
  const [heroData, promiseData] = await Promise.all([
    getHeroContent(),
    getPromiseContent(),
  ]);

  return (
    <>
      <HeroSection {...heroData} />
      <PromiseSection {...promiseData} />
    </>
  );
};

export default Homepage;
