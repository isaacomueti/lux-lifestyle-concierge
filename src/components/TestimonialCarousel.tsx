import { useState, useEffect } from "react";

const testimonials = [
  {
    quote: "LUX doesn't just manage details. They manage the entire experience of living well — with a discretion and care that is genuinely rare.",
    name: "A. Okonkwo",
    detail: "Lagos · Elite Member since 2021",
  },
  {
    quote: "From sourcing a bespoke dining set to organizing a last-minute getaway to Santorini — LUX handled it all without a single hiccup.",
    name: "J. Whitmore",
    detail: "London · Dedicated Member since 2019",
  },
  {
    quote: "I've worked with concierge services across three continents. LUX is the only one that feels genuinely personal every single time.",
    name: "C. Adeyemi",
    detail: "Abuja · Elite Member since 2020",
  },
  {
    quote: "They furnished our entire Victoria Island apartment in under three weeks — every piece was exactly what we envisioned, and more.",
    name: "R. Mensah",
    detail: "Lagos · Dedicated Member since 2022",
  },
  {
    quote: "The level of attention to detail is extraordinary. LUX anticipates what I need before I even know I need it.",
    name: "S. Hargreaves",
    detail: "Manchester · Elite Member since 2018",
  },
  {
    quote: "What sets LUX apart is their network. Impossible reservations, sold-out events — they always find a way.",
    name: "D. Obi",
    detail: "Lagos · Dedicated Member since 2023",
  },
];

const TestimonialCarousel = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="bg-page-alt py-28 px-8 md:px-16 text-center border-t border-b border-border">
      <div className="font-serif text-[80px] text-gold/[0.22] leading-[0.8] mb-9">"</div>
      <div className="relative min-h-[180px] flex items-center justify-center">
        <div key={active} className="animate-[fadeSlide_0.6s_ease-out]">
          <p className="font-serif italic font-light text-[clamp(20px,2.5vw,34px)] text-foreground leading-[1.55] max-w-[720px] mx-auto mb-11 tracking-[0.005em]">
            {t.quote}
          </p>
          <div className="divider divider-center" />
          <p className="font-sans font-extralight text-[9.5px] tracking-[0.4em] uppercase text-gold">{t.name}</p>
          <p className="font-sans font-extralight text-[9.5px] tracking-[0.3em] uppercase text-stone mt-2">{t.detail}</p>
        </div>
      </div>
      {/* Dots */}
      <div className="flex justify-center gap-2.5 mt-10">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === active ? "bg-gold w-4" : "bg-gold/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialCarousel;
