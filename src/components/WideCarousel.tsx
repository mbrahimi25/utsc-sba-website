"use client";

import Image from "next/image";
import { useState } from "react";

interface WideCarouselProps {
  images: string[];
  alts: string[];
  captions: string[];
}

export default function WideCarousel({ images, alts, captions }: WideCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  if (images.length !== alts.length || images.length !== captions.length) {
    throw new Error("WideCarousel requires images, alts, and captions to have the same length.");
  }

  if (images.length === 0) return null;

  const showImage = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? "right" : "left");
    setActiveIndex(index);
  };

  const step = (amount: number) => {
    setDirection(amount > 0 ? "right" : "left");
    setActiveIndex((index) => (index + amount + images.length) % images.length);
  };

  return (
    <section aria-label="Featured image carousel" className="w-full">
      <div className="relative h-[55vh] min-h-72 w-full overflow-hidden bg-black sm:h-[75vh]">
        <div key={activeIndex} className={`absolute inset-0 animate-carousel-${direction}`}>
          <Image
            src={images[activeIndex]}
            alt={alts[activeIndex] ?? ""}
            fill
            sizes="100vw"
            className="object-cover"
            fetchPriority="high"
            priority={activeIndex === 0}
          />
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-2xl text-white transition hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next image"
          className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-2xl text-white transition hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <p
        key={`caption-${activeIndex}`}
        aria-live="polite"
        className={`mx-auto mt-3 w-full px-4 text-center text-sm text-black dark:text-white sm:text-base animate-carousel-${direction}`}
      >
        {captions[activeIndex]}
      </p>

      <div className="mt-4 flex justify-center gap-2" aria-label="Choose an image">
        {images.map((image, index) => (
          <button
            key={`${index}-${image}`}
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
