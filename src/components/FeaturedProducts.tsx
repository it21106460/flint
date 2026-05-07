import { motion } from "framer-motion";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/hero-product.png";

const products = [
  { name: "Flint Hoist", desc: "High-pressure washer with 200 bar output for professional cleaning.", img: product1 },
  { name: "Flint Tile Cutter", desc: "50-litre portable compressor for workshops and home use.", img: product2 },
  { name: "Flint Pallet Truck", desc: "Centrifugal water pump for reliable water supply applications.", img: product3 },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-secondary py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">
          Featured Products
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              className="bg-card industrial-shadow overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold uppercase text-foreground">{p.name}</h3>
                <p className="mt-2 font-body text-sm text-muted-foreground">{p.desc}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center bg-accent px-5 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-accent-foreground transition-transform hover:scale-105"
                >
                  View Details
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
