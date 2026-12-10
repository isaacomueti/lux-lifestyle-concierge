import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/v1773662441/buma2_gm9xev.jpg",
    label: "The Buma Collection",
  },
  {
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/v1773662444/franks2_zpoakp.jpg",
    label: "The Franka Collection",
  },
  {
    image: "https://res.cloudinary.com/dm9k1oaik/image/upload/v1773662443/loretta2_fnkoqk.jpg",
    label: "The Loretta Collection",
  },
];

const EditorialSplit = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[580px]">
      <div className="bg-ink-mid relative overflow-hidden min-h-[520px] flex items-center justify-center">
        {slides.map((slide, i) => (
          <img
            key={i}
            src={slide.image}
            alt={slide.label}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
            style={{ opacity: i === active ? 0.6 : 0 }}
          />
        ))}
        <p className="absolute bottom-9 left-9 font-serif italic text-[13px] text-[hsl(25,4%,28%)] tracking-[0.05em] z-10 transition-opacity duration-500">
          {slides[active].label}
        </p>
      </div>
      <div className="bg-page-alt py-20 px-10 md:px-[72px] flex flex-col justify-center">
        <p className="eyebrow">Fine Furniture</p>
        <h2 className="text-[clamp(32px,3.2vw,50px)] text-foreground mb-6 leading-[1.1]">Spaces that<br />speak volumes.</h2>
        <div className="divider" />
        <p className="font-sans font-light text-sm leading-[1.9] text-stone max-w-[360px] tracking-[0.03em] mb-4">
          Our collections are sourced from the finest European ateliers — each piece chosen not merely for aesthetics, but for the conversation it starts.
        </p>
        <p className="font-sans font-light text-sm leading-[1.9] text-stone max-w-[360px] tracking-[0.03em] mb-7">
          From the sculptural Franka modular to the commanding Loretta Corner Sofa — every piece ships worldwide with full installation included.
        </p>
        <Link to="/collections" className="btn-lux btn-lux-ink">Browse Collections</Link>
      </div>
    </section>
  );
};

export default EditorialSplit;
