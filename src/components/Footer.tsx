import { Link } from "react-router-dom";
import luxLogo from "@/assets/lux-logo.png";

const LUX_INSTAGRAM = "https://www.instagram.com/luxlifestylemanagement/?hl=am-et";

const Footer = () => (
  <footer className="bg-ink pt-[72px] px-8 md:px-16 pb-9 border-t border-[hsla(0,0%,100%,0.05)]">
    <div className="max-w-[1400px] mx-auto mb-14 grid grid-cols-1 md:grid-cols-4 gap-14">
      {/* Brand */}
      <div>
        <img src={luxLogo} alt="LUX" className="h-12 w-auto mb-4" />
        <p className="font-sans font-light text-[12.5px] leading-[1.85] text-[hsl(30,6%,55%)] max-w-[260px] tracking-[0.025em]">
          A premier concierge service company with offices in the United Kingdom and Nigeria. Part of the ICLMNet global network.
        </p>
      </div>
      {/* Nav */}
      <div>
        <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold/65 mb-5">Navigation</p>
        <ul className="list-none space-y-3">
          {[
            { label: "Home", path: "/" },
            { label: "About", path: "/about" },
            { label: "Collections", path: "/collections" },
            { label: "Contact", path: "/contact" },
          ].map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] no-underline tracking-[0.025em] hover:text-warm transition-colors duration-300">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* Contact */}
      <div>
        <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold/65 mb-5">Contact</p>
        <p className="font-sans font-extralight text-[8px] tracking-[0.38em] uppercase text-[hsl(30,8%,48%)] mb-1">Email</p>
        <p className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] tracking-[0.025em] mb-4 leading-relaxed">hello@example.com</p>
        <p className="font-sans font-extralight text-[8px] tracking-[0.38em] uppercase text-[hsl(30,8%,48%)] mb-1">Nigeria</p>
        <p className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] tracking-[0.025em] mb-4">+234 000 000 0000</p>
        <p className="font-sans font-extralight text-[8px] tracking-[0.38em] uppercase text-[hsl(30,8%,48%)] mb-1">United Kingdom</p>
        <p className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] tracking-[0.025em]">+44 0000 000000</p>
      </div>
      {/* Offices */}
      <div>
        <p className="font-sans font-extralight text-[8.5px] tracking-[0.45em] uppercase text-gold/65 mb-5">Offices</p>
        <p className="font-sans font-extralight text-[8px] tracking-[0.38em] uppercase text-[hsl(30,8%,48%)] mb-1">Lagos</p>
        <p className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] tracking-[0.025em] mb-4 leading-relaxed">
          3b Sir Samuel Manuwa St,<br />Victoria Island, Lagos
        </p>
        <p className="font-sans font-extralight text-[8px] tracking-[0.38em] uppercase text-[hsl(30,8%,48%)] mb-1">Luton</p>
        <p className="font-sans font-light text-[12.5px] text-[hsl(30,6%,55%)] tracking-[0.025em] leading-relaxed">
          15–17 Upper George Street,<br />Luton, England, LU1 2RD
        </p>
      </div>
    </div>

    <div className="max-w-[1400px] mx-auto pt-7 border-t border-[hsla(0,0%,100%,0.05)] flex items-center justify-between flex-wrap gap-4">
      <p className="font-sans font-extralight text-[11px] tracking-[0.18em] text-[hsl(30,6%,45%)]">
        © 2026 LUX Lifestyle Management. All rights reserved.
      </p>
      <div className="flex gap-6">
        <a href={LUX_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-sans font-extralight text-[9px] tracking-[0.32em] uppercase text-[hsl(30,6%,45%)] no-underline hover:text-gold transition-colors duration-300 cursor-pointer">
          Instagram
        </a>
        {["Facebook", "WhatsApp"].map((s) => (
          <a key={s} className="font-sans font-extralight text-[9px] tracking-[0.32em] uppercase text-[hsl(30,6%,45%)] no-underline hover:text-gold transition-colors duration-300 cursor-pointer">
            {s}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
