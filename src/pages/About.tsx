import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import PageHero from "@/components/PageHero";
import teamLidya from "@/assets/team-lidya.jpg";
import teamNabila from "@/assets/team-nabila.jpg";
import teamRazzaq from "@/assets/team-razzaq.jpg";
import teamHanny from "@/assets/team-hanny.jpg";

const team = [
  {
    image: teamLidya,
    name: "Lidya Hassen",
    role: "Founder · CEO",
    bio: "The vision behind LUX — exceptional service is not a luxury, it is a standard.",
    instagram: "https://www.instagram.com/lidyarumil/reels/?hl=am-et",
  },
  {
    image: teamNabila,
    name: "Nabila Yassin",
    role: "COO",
    bio: "Precision in every operation, ensuring flawless experiences across both offices.",
  },
  {
    image: teamRazzaq,
    name: "Razzaq Adedokun",
    role: "Managing Partner",
    bio: "Powering global expansion and ensuring excellence across all touch points.",
  },
  {
    image: teamHanny,
    name: "Hanny Hassen",
    role: "Marketing Lead",
    bio: "Shaping how the world sees LUX — from brand storytelling to digital presence.",
  },
];

const About = () => {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      <PageHero eyebrow="Est. 2014" title="Our Story" />

      {/* Story */}
      <div className="py-28 px-8 md:px-16 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        <div className="fi-left">
          <p className="eyebrow">Who we are</p>
          <h2 className="text-[clamp(36px,4vw,60px)] text-foreground leading-[1.07] mb-7">A standard,<br />not a service.</h2>
          <div className="divider" />
          <p className="font-sans font-light text-sm leading-[1.95] text-stone tracking-[0.03em] mb-5">
            LUX Lifestyle Management is a premier concierge service based in the United Kingdom and Nigeria. Founded in 2014, we are proud members of ICLMNet — the International Concierge & Lifestyle Management Network.
          </p>
          <p className="font-sans font-light text-sm leading-[1.95] text-stone tracking-[0.03em]">
            From exclusive dining reservations and luxury travel to event planning and personal shopping, we handle the details so you can focus on living. Our dedicated team ensures every experience is tailored, seamless, and truly memorable.
          </p>
          <Link to="/contact" className="btn-lux btn-lux-ink mt-8">Get in touch</Link>
        </div>
        <div className="pt-0 md:pt-20 fi-right">
          <blockquote className="font-serif italic font-light text-[22px] text-foreground leading-[1.55] border-l-2 border-gold py-5 pl-7 tracking-[0.01em]">
            "Whether it's business or pleasure, LUX offers membership designed to provide the exact level of support and luxury you desire."
          </blockquote>
          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <p className="font-serif text-[36px] text-gold leading-none mb-2">10+</p>
              <p className="font-sans font-extralight text-[9px] tracking-[0.35em] uppercase text-stone">Years of service</p>
            </div>
            <div>
              <p className="font-serif text-[36px] text-gold leading-none mb-2">2</p>
              <p className="font-sans font-extralight text-[9px] tracking-[0.35em] uppercase text-stone">Global offices</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-28 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="mb-16 fi">
          <p className="eyebrow">The people behind LUX</p>
          <h2 className="text-[clamp(34px,3.5vw,52px)] text-foreground leading-[1.1]">Our team.</h2>
          <div className="divider" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px">
          {team.map((t, i) => (
            <div key={i} className="fi bg-page-alt overflow-hidden hover:bg-parchment transition-colors duration-400 group">
              <div className="h-80 relative overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="eager"
                  decoding="async"
                  fetchPriority={i < 2 ? "high" : undefined}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              </div>
              <div className="p-8">
                <p className="font-serif font-normal text-[22px] text-foreground mb-1.5">{t.name}</p>
                <p className="font-sans font-extralight text-[9.5px] tracking-[0.35em] uppercase text-gold mb-3.5">{t.role}</p>
                <p className="font-sans font-light text-[12.5px] leading-[1.8] text-stone tracking-[0.02em]">{t.bio}</p>
                {t.instagram && (
                  <a
                    href={t.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 font-sans font-extralight text-[9px] tracking-[0.3em] uppercase text-gold no-underline hover:text-gold-lt transition-colors duration-300"
                  >
                    Instagram →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Network */}
      <section className="bg-ink py-20 px-8 md:px-16 text-center">
        <div className="fi">
          <p className="eyebrow eyebrow-center" style={{ color: "hsl(39, 48%, 55%)" }}>Part of something larger</p>
          <h2 className="text-[clamp(28px,3vw,44px)] text-warm mb-5 leading-[1.15]">International Concierge &amp;<br />Lifestyle Management Network</h2>
          <div className="divider divider-center" style={{ background: "hsl(39, 52%, 47%)", opacity: 0.3 }} />
          <p className="font-sans font-light text-[13px] leading-[1.85] text-[hsl(20,4%,34%)] max-w-[480px] mx-auto mb-9 tracking-[0.03em]">
            A proud member of ICLMNet — a global network of elite lifestyle management companies, giving our clients seamless service across borders.
          </p>
          <Link to="/contact" className="btn-lux btn-lux-gold">Enquire about membership</Link>
        </div>
      </section>
    </div>
  );
};

export default About;
