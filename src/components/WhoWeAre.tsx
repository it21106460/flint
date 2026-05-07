import { motion } from "framer-motion";
import RotatingEarth from "@/components/ui/wireframe-dotted-globe";

const WhoWeAre = () => {
  return (
    <section id="about-us" className="relative py-24 overflow-hidden bg-background">
      {/* Rotating Globe Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
        <RotatingEarth width={900} height={1200} />
      </div>

      <div className="container relative z-10 mx-auto flex justify-center px-4">
        <motion.div
          className="max-w-2xl p-10 text-center rounded-2xl border border-white/20 bg-white/5 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_40px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 0.5, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl">
            Who We Are
          </h2>
          <p className="mt-6 font-body text-white/70 leading-relaxed">
            Flint is a trusted supplier of industrial and household equipment,
            delivering reliable performance and long-term value to professionals
            and homeowners.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center bg-accent px-6 py-3 font-heading text-sm font-semibold uppercase tracking-widest text-accent-foreground transition-transform hover:scale-105 rounded-lg"
          >
            Learn More →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeAre;
