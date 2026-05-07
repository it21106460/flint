import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import flintLogo from "@/assets/FLINT.png";

const navLinks = ["Home", "About Us", "Products"];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4">
      <motion.div
        className="mx-auto max-w-6xl rounded-full border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex h-16 items-center justify-between px-5 md:px-6">
          {/* Logo */}
          <a href="#" className="flex-shrink-0">
            <img
              src={flintLogo}
              alt="Flint"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                className="font-body text-[15px] md:text-base font-medium text-white/70 transition-colors duration-200 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact-us"
              className="inline-flex items-center justify-center rounded-full bg-red-500 px-5 py-2.5 font-body text-[15px] md:text-base font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-red-600 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 0.8 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden md:hidden border-t border-white/10"
            >
              <div className="flex flex-col items-center gap-1 py-4">
                {navLinks.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                    className="w-full text-center py-3 font-body text-base text-white/70 hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <a
                  href="#contact-us"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-red-500 px-6 py-3 font-body text-base font-semibold text-white hover:bg-red-600"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default Header;
