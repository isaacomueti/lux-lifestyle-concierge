import { useEffect, useRef, useState } from "react";

interface RevealImageProps {
  src: string;
  hoverSrc: string;
  alt: string;
  className?: string;
}

const RevealImage = ({ src, hoverSrc, alt, className = "" }: RevealImageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setRevealed(true), 2000);
          observer.disconnect();
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
      <img
        src={hoverSrc}
        alt={`${alt} alternate`}
        className="absolute inset-0 w-full h-full object-cover transition-none"
        style={{
          clipPath: revealed ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          transition: revealed ? "clip-path 1.2s cubic-bezier(0.65, 0, 0.35, 1)" : "none",
        }}
      />
    </div>
  );
};

export default RevealImage;
