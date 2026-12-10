import { useState, useEffect, useCallback } from "react";
import chair1 from "@/assets/chair-1.png";
import chair2 from "@/assets/chair-2.png";
import chair3 from "@/assets/chair-3.png";
import chair4 from "@/assets/chair-4.png";

const images = [chair1, chair2, chair3, chair4];
const DURATION = 4000; // 4s per image

const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const advance = useCallback(() => {
    setAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % images.length);
      setAnimating(false);
    }, 800);
  }, []);

  useEffect(() => {
    const interval = setInterval(advance, DURATION);
    return () => clearInterval(interval);
  }, [advance]);

  const nextIdx = (current + 1) % images.length;

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Current image — slides out left */}
      <img
        src={images[current]}
        alt=""
        className="absolute max-h-[75%] max-w-[85%] object-contain drop-shadow-2xl transition-transform duration-800 ease-in-out"
        style={{
          transform: animating ? "translateX(-120%)" : "translateX(0)",
          // Push image slightly left to overlap the brown divider
          left: "-8%",
        }}
      />
      {/* Next image — slides in from right */}
      <img
        src={images[nextIdx]}
        alt=""
        className="absolute max-h-[75%] max-w-[85%] object-contain drop-shadow-2xl transition-transform duration-800 ease-in-out"
        style={{
          transform: animating ? "translateX(0)" : "translateX(120%)",
          left: "-8%",
        }}
      />
    </div>
  );
};

export default HeroSlideshow;
