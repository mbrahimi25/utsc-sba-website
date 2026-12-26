"use client";

import Image from "next/image";
import { useState } from "react";

interface ArticleCarouselProps {
  images: string[];
  alts: string[];
  captions: string[];
}

export default function ArticleCarousel({ images, alts, captions }: ArticleCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  if (images.length !== alts.length || images.length !== captions.length) {
    throw new Error("ArticleCarousel requires images, alts, and captions to have the same length.");
  }

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];
  const showImage = (index: number) => {
    setDirection(index > activeIndex ? "right" : "left");
    setActiveIndex(index);
  };
  const step = (amount: number) => {
    setDirection(amount > 0 ? "right" : "left");
    setActiveIndex((index) => (index + amount + images.length) % images.length);
  };

  return (
    <section aria-label="Article image gallery" className="mx-auto my-10 w-full max-w-4xl">
      <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden bg-black/10 sm:aspect-[16/9]">
        <div key={activeIndex} className={`absolute inset-0 animate-carousel-${direction}`}>
          <Image
            src={activeImage}
            alt={alts[activeIndex] ?? ""}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            fetchPriority="high"
            priority={activeIndex === 0}
          />
        </div>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-2xl text-white transition hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next image"
          className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-2xl text-white transition hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <p key={activeIndex} aria-live="polite" className={`mt-3 w-full text-left text-sm text-black/90 dark:text-white/90 sm:text-base animate-carousel-${direction}`}>
        {captions[activeIndex]}
      </p>
      <div className="mt-4 flex justify-center gap-2" aria-label="Choose an image">
        {images.map((_, index) => (
          <button
            key={`${index}-${images[index]}`}
            type="button"
            onClick={() => showImage(index)}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`size-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
              index === activeIndex
                ? "scale-125 bg-black dark:bg-white"
                : "bg-black/35 hover:bg-black/60 dark:bg-white/45 dark:hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
