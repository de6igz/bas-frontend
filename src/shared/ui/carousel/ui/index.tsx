import React, { useCallback, useEffect, useRef, useState } from "react";
import ChevronLeft from "./assets/chevron_left.svg?react";
import ChevronRight from "./assets/chevron_right.svg?react";

interface CarouselItem {
  image: string;
  alt: string;
}

interface CarouselProps {
  items: CarouselItem[];
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
  buttonClassName?: string;
  clickableFullscreen?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  className = "",
  containerClassName = "",
  imageClassName = "",
  buttonClassName = "",
  clickableFullscreen = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback((): void => {
    setCurrentIndex((prevIndex) =>
      prevIndex < items.length - 1 ? prevIndex + 1 : 0
    );
  }, [items.length]);

  const prevSlide = useCallback((): void => {
    setCurrentIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : items.length - 1
    );
  }, [items.length]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.scrollTo({
        left: carousel.offsetWidth * currentIndex,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        nextSlide();
      } else if (event.key === "ArrowLeft") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [nextSlide, prevSlide]);

  return (
    <button className={className}>
      <div className={"relative w-full max-h-screen h-full"}>
        <div
          ref={carouselRef}
          className={`flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide no-scrollbar h-full ${containerClassName}`}
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {items.map((item, index) => (
            <img
              key={index}
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className={`w-full flex-shrink-0 snap-center object-cover ${imageClassName}`}
            />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className={`absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 ${buttonClassName}`}
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 ${buttonClassName}`}
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </button>
  );
};

export default Carousel;
