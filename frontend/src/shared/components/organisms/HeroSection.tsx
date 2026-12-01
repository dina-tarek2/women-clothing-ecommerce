import Image from "next/image";
import { Container } from "@/shared/components/atoms/Container";
import {
  HeroContentBlock,
  type HeroContentBlockProps,
} from "@/shared/components/molecules/HeroContentBlock";
import { cn } from "@/lib/utils";

export type HeroImage = {
  src: string;
  alt: string;
};

export type HeroSectionProps = HeroContentBlockProps & {
  image: HeroImage;
  className?: string;
};

export function HeroSection({ image, className, ...content }: HeroSectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="grid items-center gap-10 py-10 md:gap-12 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <HeroContentBlock {...content} />

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-surface">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}