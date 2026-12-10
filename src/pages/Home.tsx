import { Link } from "react-router-dom";
import { useRef, useEffect, useState, useCallback } from "react";
import { products } from "@/data/products";
import Footer from "@/components/Footer";

interface SectionData {
  slug: string;
  subtitle: string;
  type: "video" | "image";
  src: string;
  name: string;
}

const TRIM_START = 3;
const TRIM_END = 3;

const buildSections = (): SectionData[] => {
  const productSections = [
    { slug: "loretta", subtitle: "Corner Sofa" },
    { slug: "buma", subtitle: "Statement Sofa" },
    { slug: "franka", subtitle: "Modular System" },
    { slug: "lia", subtitle: "Living Room" },
    { slug: "siena", subtitle: "Sofa System" },
    { slug: "mila", subtitle: "Contemporary" },
    { slug: "legato", subtitle: "Seamless Flow" },
    { slug: "simba", subtitle: "Oversized Comfort" },
  ];

  const hero: SectionData = {
    slug: "hero",
    subtitle: "TV Unit",
    type: "video",
    src: "https://yolliving.com/uploads/1slid.mp4",
    name: "Lipa",
  };

  const mapped: SectionData[] = productSections.map((s) => {
    const product = products.find((p) => p.slug === s.slug);
    if (!product) return null!;
    return {
      slug: product.slug,
      subtitle: s.subtitle,
      type: "image" as const,
      src: product.heroImage,
      name: product.name,
    };
  }).filter(Boolean);

  const mumba: SectionData = {
    slug: "mumba",
    subtitle: "Armchair",
    type: "video",
    src: "/videos/mumba.mp4",
    name: "Mumba",
  };

  return [hero, ...mapped, mumba];
};

const allSections = buildSections();

const useVideoTrim = (videoRef: React.RefObject<HTMLVideoElement | null>) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onMeta = () => {
      video.currentTime = TRIM_START;
    };

    const onSeeked = () => {
      if (!ready) {
        setReady(true);
        video.play().catch(() => {});
      }
    };

    const onTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - TRIM_END) {
        video.currentTime = TRIM_START;
      }
    };

    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("timeupdate", onTimeUpdate);

    if (video.readyState >= 1) {
      video.currentTime = TRIM_START;
    }

    return () => {
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [ready, videoRef]);

  return ready;
};

const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const mumbaVideoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const heroReady = useVideoTrim(heroVideoRef);
  const mumbaReady = useVideoTrim(mumbaVideoRef);

  const handleScroll = useCallback(() => {
    const vh = window.innerHeight;
    setScrollProgress(window.scrollY / vh);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const mainSections = allSections.slice(0, -1);
  const mumbaSection = allSections[allSections.length - 1];

  return (
    <div ref={containerRef} className="relative">
      {/* Mumba — fixed background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 overflow-hidden bg-[#2a2420]">
          <video
            ref={mumbaVideoRef}
            muted
            playsInline
            preload="auto"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              mumbaReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={mumbaSection.src} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[hsla(30,12%,6%,0.55)] via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 flex flex-col justify-end z-10 pointer-events-none px-8 md:px-16 pb-48">
          <p
            className="font-sans font-extralight text-[10px] tracking-[0.4em] uppercase text-white/70 mb-3"
            style={{ textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}
          >
            {mumbaSection.subtitle} · 2025
          </p>
          <h2
            className="font-serif font-light text-[clamp(48px,9vw,120px)] text-white leading-[0.9] tracking-[-0.02em] uppercase"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
          >
            {mumbaSection.name}
          </h2>
        </div>
      </div>

      {/* Main sticky sections */}
      <div className="relative z-10">
        <div>
          {mainSections.map((section, i) => {
            const isHeroVideo = i === 0;

            const sectionProgress = Math.max(0, Math.min(1, scrollProgress - i));
            const currentY = sectionProgress * -80;
            const currentOpacity = 1 - sectionProgress;

            return (
              <div
                key={section.slug}
                className="h-[100dvh] w-full sticky top-0 bg-[#2a2420]"
                style={{ zIndex: i + 1 }}
              >
                {section.type === "video" ? (
                  <div className="absolute inset-0 overflow-hidden">
                    <video
                      ref={isHeroVideo ? heroVideoRef : undefined}
                      muted
                      playsInline
                      preload="auto"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        isHeroVideo && !heroReady ? "opacity-0" : "opacity-100"
                      }`}
                      {...(!isHeroVideo ? { autoPlay: true, loop: true } : {})}
                    >
                      <source src={section.src} type="video/mp4" />
                    </video>
                  </div>
                ) : (
                  <Link
                    to={`/collections/${section.slug}`}
                    className="block absolute inset-0 overflow-hidden group no-underline"
                  >
                    <img
                      src={section.src}
                      alt={section.name}
                      loading="eager"
                      decoding="async"
                      fetchPriority={i === 1 ? "high" : undefined}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[hsla(30,12%,6%,0.55)] via-transparent to-transparent pointer-events-none" />

                <div
                  className="absolute inset-0 flex flex-col justify-end z-10 pointer-events-none px-8 md:px-16 pb-48"
                  style={{
                    transform: `translateY(${currentY}px)`,
                    opacity: Math.max(0, currentOpacity),
                    transition: "transform 0.1s ease-out",
                    willChange: "transform, opacity",
                  }}
                >
                  <p
                    className="font-sans font-extralight text-[10px] tracking-[0.4em] uppercase text-white/80 mb-3"
                    style={{ textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}
                  >
                    {section.subtitle} · 2025
                  </p>
                  <h2
                    className="font-serif font-light text-[clamp(48px,9vw,120px)] text-white leading-[0.9] tracking-[-0.02em] uppercase"
                    style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
                  >
                    {section.name}
                  </h2>
                  {section.type === "image" && (
                    <span className="pointer-events-auto mt-5">
                      <Link
                        to={`/collections/${section.slug}`}
                        className="font-sans font-extralight text-[10px] tracking-[0.3em] uppercase text-white/60 transition-colors duration-300 hover:text-white/90 no-underline"
                        style={{ textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}
                      >
                        View Collection →
                      </Link>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Spacer to reveal fixed Mumba */}
        <div className="h-[100dvh] w-full" style={{ zIndex: mainSections.length + 1 }} />

        {/* Footer scrolls over Mumba */}
        <div className="relative" style={{ zIndex: mainSections.length + 2 }}>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Home;
