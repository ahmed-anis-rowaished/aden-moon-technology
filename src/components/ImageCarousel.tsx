import { useEffect, useRef, useState } from "react";

interface ImageCarouselProps {
  images: { src: string; alt: string }[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Duplicate images for seamless loop
  const allImages = [...images, ...images];

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= images.length) return 1;
        return prev + 1;
      });
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [images.length]);

  const handleTransitionEnd = () => {
    if (currentIndex >= images.length) {
      // Jump back to the real first image without transition
      setCurrentIndex(0);
    }
  };

  return (
    <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
      <div
        className="flex h-full"
        style={{
          transform: `translateX(-${currentIndex * (100 / allImages.length)}%)`,
          transition: currentIndex === 0 ? "none" : "transform 0.8s ease-in-out",
          width: `${allImages.length * 100}%`,
          direction: "ltr",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {allImages.map((image, index) => (
          <div
            key={index}
            className="h-full flex-shrink-0"
            style={{ width: `${100 / allImages.length}%` }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              (currentIndex % images.length) === index
                ? "bg-accent scale-125"
                : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
