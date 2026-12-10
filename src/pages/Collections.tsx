import { useState } from "react";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { products } from "@/data/products";
import RevealImage from "@/components/RevealImage";
import PageHero from "@/components/PageHero";

const tabs = [
  { label: "All Pieces", value: "all" },
  { label: "Sofas", value: "sofa" },
  { label: "Chairs", value: "chair" },
  { label: "Storage", value: "storage" },
];

const Collections = () => {
  const [activeCat, setActiveCat] = useState("all");
  const ref = useFadeIn();

  const filtered = activeCat === "all" ? products : products.filter((p) => p.cat === activeCat);

  return (
    <div ref={ref}>
      <PageHero eyebrow="Fine Furniture" title="Collections" />

      <div className="py-16 px-8 md:px-16 max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="fi-left">
          <p className="eyebrow">Curated living</p>
          <h2 className="text-[clamp(34px,4vw,58px)] text-foreground leading-[1.08] max-w-[500px]">Every piece chosen<br />with intention.</h2>
        </div>
        <p className="fi-right font-sans font-light text-[13px] leading-[1.85] text-stone max-w-[300px] tracking-[0.03em]">
          Our furniture collections are sourced from European and international ateliers — selected for craftsmanship, materiality, and the lives they make more beautiful.
        </p>
      </div>

      {/* Tabs */}
      <div className="fi px-8 md:px-16 pb-12 max-w-[1400px] mx-auto flex gap-0 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveCat(tab.value)}
            className={`font-sans font-extralight text-[10px] tracking-[0.3em] uppercase px-7 py-3 cursor-pointer border-b-2 -mb-px transition-colors duration-300 bg-transparent ${
              activeCat === tab.value
                ? "text-gold border-gold"
                : "text-stone border-transparent hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="px-8 md:px-16 py-16 pb-24 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
        {filtered.map((product, i) => (
          <Link
            to={`/collections/${product.slug}`}
            key={product.slug + i}
            className="fi bg-page-alt overflow-hidden cursor-pointer hover:bg-parchment transition-colors duration-400 group relative no-underline"
          >
            <RevealImage
              src={product.image}
              hoverSrc={product.imageHover}
              alt={product.name}
              className="h-[300px]"
            />
            <div className="p-6 pb-9 border-b border-border">
              <p className="font-sans font-extralight text-[8.5px] tracking-[0.42em] uppercase text-gold mb-2">{product.collection}</p>
              <p className="font-serif font-normal text-[20px] text-foreground mb-1.5">{product.name}</p>
              <p className="font-sans font-light text-[12px] leading-[1.75] text-stone tracking-[0.02em]">{product.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Shipping Banner */}
      <div className="bg-page-alt border-t border-border py-14 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="fi-left">
            <p className="eyebrow">Worldwide delivery</p>
            <h2 className="text-[clamp(24px,2.5vw,38px)] text-foreground leading-[1.15]">Every piece, anywhere in the world.</h2>
          </div>
          <div className="fi-right flex gap-12 flex-wrap">
            {[
              { label: "Worldwide", icon: <circle cx="14" cy="14" r="12" stroke="#B8923A" strokeWidth=".8" /> },
              { label: "White Glove", icon: <><rect x="4" y="8" width="20" height="14" rx="3" stroke="#B8923A" strokeWidth=".8" /><path d="M9 12h10M9 16h6" stroke="#B8923A" strokeWidth="1" strokeLinecap="round" /></> },
              { label: "Best Quality", icon: <path d="M14 4l2.4 7.4H24l-6.2 4.5 2.4 7.4L14 19l-6.2 4.3 2.4-7.4L4 11.4h7.6z" stroke="#B8923A" strokeWidth=".8" strokeLinejoin="round" /> },
              { label: "Secure Pay", icon: <><rect x="5" y="10" width="18" height="12" rx="2" stroke="#B8923A" strokeWidth=".8" /><path d="M10 10V8a4 4 0 0 1 8 0v2" stroke="#B8923A" strokeWidth=".8" /></> },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mx-auto mb-2">{badge.icon}</svg>
                <p className="font-sans font-extralight text-[9px] tracking-[0.35em] uppercase text-stone">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
