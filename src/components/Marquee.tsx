const items = [
  "Luxury Concierge",
  "Bespoke Interiors",
  "Global Reach",
  "Private Travel",
  "Fine Furniture",
  "Dedicated Membership",
  "Worldwide Shipping",
  "White Glove Service",
];

const Marquee = () => (
  <div className="bg-gold py-3 overflow-hidden whitespace-nowrap" aria-hidden="true">
    <div className="inline-flex animate-[marquee_34s_linear_infinite]">
      {[0, 1].map((i) => (
        <span key={i} className="inline-flex items-center">
          {items.map((item, j) => (
            <span key={j} className="font-sans font-extralight text-[9.5px] tracking-[0.38em] uppercase text-warm px-8 inline-flex items-center gap-8">
              {item}
              <span className="w-[3px] h-[3px] rounded-full bg-warm/40 inline-block" />
            </span>
          ))}
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
