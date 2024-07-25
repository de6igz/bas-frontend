import React, { useCallback, useEffect, useState } from "react";
import Carousel from "shared/ui/carousel/ui";

interface CarouselItem {
  image: string;
  alt: string;
}

interface CarouselFullscreenProps {
  items: CarouselItem[];
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
  buttonClassName?: string;
  clickableFullscreen?: boolean;
}

const CarouselFullscreen: React.FC<CarouselFullscreenProps> = ({
  items,
  className = "",
  containerClassName = "",
  imageClassName = "",
  buttonClassName = "",
  clickableFullscreen = false,
}) => {
  const [isFullscreen, setIsFullscreen] =
    useState<boolean>(clickableFullscreen);

  const handleEscapeKey = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      document.addEventListener("keydown", handleEscapeKey);
    }

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isFullscreen, handleEscapeKey]);

  return (
    <>
      {isFullscreen && (
        <>
          <div
            className="z-[100] fixed top-0 left-0 w-screen h-screen bg-black opacity-90"
            onClick={() => setIsFullscreen(false)}
          />
          <Carousel
            items={items}
            className="z-[100] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 outline outline-[10px] w-9/12 max-h-5/6 outline-neutral-800 bg-neutral-800 rounded-sm"
            containerClassName={containerClassName}
            imageClassName={"!object-contain"}
            buttonClassName={buttonClassName}
          />
        </>
      )}
      <div onClick={() => setIsFullscreen(true)}>
        <Carousel
          items={items}
          className={className}
          containerClassName={containerClassName}
          imageClassName={imageClassName}
          buttonClassName={buttonClassName}
        />
      </div>
    </>
  );
};

export default CarouselFullscreen;
