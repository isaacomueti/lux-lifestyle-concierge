import { useState } from "react";
import { useFadeIn } from "@/hooks/use-fade-in";
import PageHero from "@/components/PageHero";

const LUX_INSTAGRAM = "https://www.instagram.com/luxlifestylemanagement/?hl=am-et";

const Contact = () => {
  const [sent, setSent] = useState(false);
  const ref = useFadeIn();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div ref={ref}>
      <PageHero eyebrow="Get in touch" title="Contact Us" />

      <div className="py-24 px-8 md:px-16 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-16 md:gap-24">
        {/* Left */}
        <div className="fi-left">
          <p className="eyebrow">Let's talk</p>
          <h2 className="text-[clamp(34px,3.8vw,56px)] text-foreground leading-[1.07] mb-6">We'd love to<br />hear from you.</h2>
          <div className="divider" />
          <p className="font-sans font-light text-sm leading-[1.9] text-stone max-w-[380px] tracking-[0.03em] mb-12">
            Whether you have questions about membership, a product enquiry, or simply want to explore what LUX can do for you — reach out. We respond to every enquiry personally.
          </p>
          <div className="mb-7">
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold mb-1.5">Email</p>
            <p className="font-sans font-light text-sm text-foreground tracking-[0.02em] leading-[1.7]">hello@example.com</p>
          </div>
          <div className="mb-7">
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold mb-1.5">Nigeria</p>
            <p className="font-sans font-light text-sm text-foreground tracking-[0.02em]">+234 000 000 0000</p>
          </div>
          <div className="mb-10">
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold mb-1.5">United Kingdom</p>
            <p className="font-sans font-light text-sm text-foreground tracking-[0.02em]">+44 0000 000000</p>
          </div>
          <div>
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold mb-2">Follow us</p>
            <div className="flex gap-5">
              <a href={LUX_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-sans font-extralight text-[9.5px] tracking-[0.3em] uppercase text-stone no-underline cursor-pointer hover:text-gold transition-colors duration-300">
                Instagram
              </a>
              {["Facebook", "WhatsApp"].map((s) => (
                <span key={s} className="font-sans font-extralight text-[9.5px] tracking-[0.3em] uppercase text-stone cursor-pointer hover:text-gold transition-colors duration-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="fi-right bg-page-alt p-10 md:p-14 border border-border">
          <p className="eyebrow mb-8">Send a message</p>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-2">
                <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">First Name</label>
                <input type="text" placeholder="John" className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">Last Name</label>
                <input type="text" placeholder="Doe" className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-2">
                <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">Email Address</label>
                <input type="email" placeholder="you@example.com" className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">Phone Number</label>
                <input type="tel" placeholder="+234 000 000 0000" className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300" />
              </div>
            </div>
            <div className="flex flex-col gap-2 mb-4">
              <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">I am interested in</label>
              <select className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300 cursor-pointer appearance-none">
                <option value="">Select a service...</option>
                <option>Dedicated Membership</option>
                <option>Elite Membership</option>
                <option>Furniture &amp; Collections</option>
                <option>Private Travel</option>
                <option>Concierge Services</option>
                <option>General Enquiry</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 mb-4">
              <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone">Message</label>
              <textarea placeholder="Tell us what you have in mind..." className="font-sans font-light text-[13px] tracking-[0.03em] text-foreground bg-warm border border-border px-4 py-3.5 outline-none focus:border-gold/50 focus:bg-white transition-all duration-300 h-36 resize-y" />
            </div>
            <button
              type="submit"
              disabled={sent}
              className={`btn-lux w-full mt-2 text-center ${sent ? "bg-[hsl(140,35%,35%)] text-warm" : "btn-lux-ink"}`}
            >
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
            <p className="font-sans font-extralight text-[11px] text-dust tracking-[0.05em] mt-4 text-center">
              We respond to every enquiry within 24 hours.
            </p>
          </form>
        </div>
      </div>

      {/* Offices */}
      <section className="bg-ink py-20 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-px">
          <div className="fi bg-[hsl(30,8%,9%)] p-10 md:p-12 border border-[hsla(0,0%,100%,0.04)] hover:border-gold/20 transition-colors duration-400">
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.48em] uppercase text-gold-lt mb-4">Lagos, Nigeria</p>
            <h3 className="font-serif font-normal text-[22px] text-warm mb-5">Victoria Island Office</h3>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] leading-[1.75] mb-1">3b Sir Samuel Manuwa Street</p>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] leading-[1.75]">Victoria Island, Lagos 106104</p>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] mt-4">+234 000 000 0000</p>
          </div>
          <div className="fi bg-[hsl(30,8%,9%)] p-10 md:p-12 border border-[hsla(0,0%,100%,0.04)] hover:border-gold/20 transition-colors duration-400">
            <p className="font-sans font-extralight text-[8.5px] tracking-[0.48em] uppercase text-gold-lt mb-4">Luton, England</p>
            <h3 className="font-serif font-normal text-[22px] text-warm mb-5">United Kingdom Office</h3>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] leading-[1.75] mb-1">15–17 Upper George Street</p>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] leading-[1.75]">Luton, England, LU1 2RD</p>
            <p className="font-sans font-light text-[13px] text-[hsl(20,4%,34%)] tracking-[0.025em] mt-4">+44 0000 000000</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
