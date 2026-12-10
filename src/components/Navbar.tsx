import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import luxLogo from "@/assets/lux-logo.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Collections", path: "/collections" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const textStyle = { textShadow: "0 1px 6px rgba(0,0,0,0.5)" };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-8 md:px-16 py-6 bg-black/15 backdrop-blur-md border-b border-white/10 transition-all duration-500"
      >
        <Link to="/" className="flex flex-col items-start no-underline">
          <img
            src={luxLogo}
            alt="LUX Lifestyle Management"
            className="h-10 w-auto transition-all duration-500 brightness-0 invert drop-shadow-md"
          />
        </Link>

        <ul className="hidden md:flex gap-11 list-none">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`font-sans font-normal text-[11px] tracking-[0.22em] uppercase no-underline transition-colors duration-300 relative group ${
                  location.pathname === link.path
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
                style={textStyle}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-white transition-all duration-400 ${
                    location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden md:inline-block font-sans font-normal text-[10px] tracking-[0.28em] uppercase no-underline px-6 py-2.5 transition-all duration-400 text-white border border-white/40 hover:bg-white/15 hover:border-white/70"
          style={textStyle}
        >
          Enquire
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px transition-all duration-300 bg-white ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }} />
          <span className={`block w-6 h-px transition-all duration-300 bg-white ${menuOpen ? "opacity-0" : ""}`} style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }} />
          <span className={`block w-6 h-px transition-all duration-300 bg-white ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[300] bg-white/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{background: 'linear-gradient(to bottom, #f8f6f2 0%, #fff 20%, #fff 100%)'}}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-8 bg-transparent border-none cursor-pointer p-1"
          aria-label="Close menu"
        >
          <span className="block w-6 h-px bg-gold rotate-45 translate-y-px" />
          <span className="block w-6 h-px bg-gold -rotate-45 -translate-y-px" />
        </button>

        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`font-serif font-light text-[28px] tracking-[0.08em] no-underline transition-colors duration-300 ${
              location.pathname === link.path ? "text-gold" : "text-foreground hover:text-gold"
            }`}
          >
            {link.label}
          </Link>
        ))}

        <Link
          to="/contact"
          className="mt-4 font-sans font-light text-[10px] tracking-[0.28em] uppercase text-gold no-underline border border-gold/45 px-8 py-3 transition-all duration-400 hover:bg-gold hover:text-warm"
        >
          Enquire
        </Link>
      </div>
    </>
  );
};

export default Navbar;
