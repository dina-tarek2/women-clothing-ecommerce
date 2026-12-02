import Image from "next/image";
import { Container } from "@/shared/components/atoms/Container";
import {
  PromiseContent,
  type PromiseContentProps,
} from "@/shared/components/molecules/PromiseContent";
import { cn } from "@/lib/utils";

export type PromiseImage = {
  src: string;
  alt: string;
};

export type PromiseSectionProps = PromiseContentProps & {
  image: PromiseImage;
  className?: string;
};

export function PromiseSection({
  image,
  className,
  ...content
}: PromiseSectionProps) {
  return (
    <section className={cn("bg-rose-50", className)}>
      <Container className="grid items-center gap-10 py-14 md:gap-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <PromiseContent {...content} />

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface md:aspect-[3/2] lg:aspect-[3/4]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}