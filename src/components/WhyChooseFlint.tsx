import { motion } from "framer-motion";
import { ShieldCheck, BadgeDollarSign, Wrench, HeadphonesIcon } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";

const features = [
  { icon: ShieldCheck, title: "Quality Products", desc: "Rigorous quality control on every item" },
  { icon: BadgeDollarSign, title: "Competitive Prices", desc: "Best value without compromise" },
  { icon: Wrench, title: "Spare Parts Available", desc: "Full range of genuine spare parts" },
  { icon: HeadphonesIcon, title: "Reliable After Sales", desc: "Dedicated support when you need it" },
];

const WhyChooseFlint = () => {
  return (
    <section className="relative w-full overflow-hidden bg-primary py-24">
      {/* Radial mask to fade the boxes at the edges */}
      <div className="absolute inset-0 w-full h-full bg-primary z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

      {/* Animated background boxes */}
      <Boxes />

      {/* Content */}
      <div className="container relative z-30 mx-auto px-4">
        <h2
          className={cn(
            "text-center font-heading text-3xl font-bold uppercase text-primary-foreground md:text-4xl"
          )}
        >
          Why Choose Flint
        </h2>
        <p className="text-center mt-2 text-primary-foreground/70 max-w-xl mx-auto">
          We deliver industrial-grade performance backed by unmatched service and support.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="relative z-30 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center border-2 border-accent rounded-lg bg-secondary/50 backdrop-blur-sm">
                <f.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold uppercase text-primary-foreground">
                {f.title}
              </h3>
              <p className="mt-2 font-body text-sm text-primary-foreground/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseFlint;
