import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact-us" className="bg-primary pt-16 pb-8">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:grid-cols-3">
        {/* About */}
        <div>
          <div className="flex items-center gap-1 mb-4">
            <span className="font-heading text-xl font-bold text-accent">FL</span>
            <span className="font-heading text-xl font-bold text-primary-foreground">INT</span>
          </div>
          <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
            Your trusted partner for industrial and home equipment. Quality tools
            and machinery backed by reliable service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2">
            {["Home", "About Us", "Products", "Reviews", "Contact Us"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase().replace(/\s/g, "-")}`}
                  className="font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
            Contact
          </h4>
          <ul className="mt-4 space-y-2 font-body text-sm text-primary-foreground/60">
            <li>info@flint.com</li>
            <li>+1 (555) 123-4567</li>
            <li>123 Industrial Blvd, Suite 100</li>
          </ul>
          <div className="mt-6 flex gap-4">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-primary-foreground/20 text-primary-foreground/60 transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-12 border-t border-primary-foreground/10 pt-6 px-4">
        <p className="text-center font-body text-xs text-primary-foreground/40">
          © 2026 Flint. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
