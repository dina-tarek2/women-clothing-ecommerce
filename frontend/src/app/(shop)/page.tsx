import {
  getHeroContent,
  getPromiseContent,
  getWhyShopContent,
} from "@/features/home/services/home.service";
import { HeroSection } from "@/shared/components/organisms/HeroSection";
import { PromiseSection } from "@/shared/components/organisms/PromiseSection";
import { WhyShopSection } from "@/shared/components/organisms/WhyShopSection";

const Homepage = async () => {
  const [heroData, promiseData, whyShopData] = await Promise.all([
    getHeroContent(),
    getPromiseContent(),
    getWhyShopContent(),
  ]);

  return (
    <>
      <HeroSection {...heroData} />
      <PromiseSection {...promiseData} />
      <WhyShopSection {...whyShopData} />
    </>
  );
};

export default Homepage;
