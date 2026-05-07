import { MousePointer2, ArrowRight } from "lucide-react";
import { AntiGravityCanvas } from "@/components/ui/particle-effect-for-hero";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-black overflow-hidden selection:bg-accent selection:text-white"
    >
      {/* Interactive Particle Canvas Background */}
      <AntiGravityCanvas />

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
        <div className="max-w-4xl w-full text-center space-y-8">
          {/* Badge */}
          <div className="inline-block animate-fade-in-up">
            <span className="py-1 px-3 border border-white/20 rounded-full text-xs font-mono text-white/60 tracking-widest uppercase bg-white/5 backdrop-blur-sm">
              Industrial &amp; Home Equipment
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}
          >
            <span className="bg-gradient-to-b from-white/90 via-white/40 to-white/10 bg-clip-text text-transparent">
              FLINT POWER
            </span>
            <br />
            <span
              className="bg-gradient-to-b from-red-400/90 via-red-500/40 to-red-500/10 bg-clip-text text-transparent"
              style={{ WebkitTextStroke: "1px rgba(239,68,68,0.25)" }}
            >
              SOLUTIONS
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 font-light font-body leading-relaxed">
            Powering industries and homes with reliable equipment you can trust.
            Explore our full range of air compressors, generators, and power
            tools built for performance.
          </p>

          {/* CTA Buttons */}
          <div className="pt-8 flex flex-wrap justify-center gap-4 pointer-events-auto">
            <a
              href="#products"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-heading font-bold tracking-wide overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:bg-white/20 hover:border-white/40 hover:shadow-[0_4px_30px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10">Explore Products</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact-us"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-heading font-bold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 bg-red-500 text-white hover:bg-red-600 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll / Interact Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-pulse pointer-events-none z-10">
        <span className="text-[10px] uppercase tracking-[0.2em] font-mono">
          Interact
        </span>
        <MousePointer2 size={16} />
      </div>
    </section>
  );
};

export default HeroSection;
