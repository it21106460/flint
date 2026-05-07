import { motion } from "framer-motion";
import catCompressor from "@/assets/cat-compressor.jpg";
import catPressureWasher from "@/assets/cat-pressure-washer.jpg";
import catWaterMotor from "@/assets/cat-water-motor.jpg";
import catGrassCutter from "@/assets/cat-grass-cutter.jpg";
import catHandTools from "@/assets/cat-hand-tools.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import weldingPlant from "@/assets/welding plant.png";
import generator from "@/assets/genarator.png";
import fastners from "@/assets/fastners.jpeg";
import drillingToolingBit from "@/assets/Drilling and tooling bit.png";
import cleaningMachine from "@/assets/cleaning machine.png";
import palletTrucks from "@/assets/chainBlock.jpeg";

const categories = [
  { title: "Air Compressors", desc: "Heavy-duty compressors for every need", img: catCompressor },
  { title: "Pressure Washers", desc: "High-performance cleaning solutions", img: catPressureWasher },
  { title: "Grass Cutters", desc: "Precision lawn care equipment", img: catGrassCutter },
  { title: "Locks", desc: "Professional-grade Locks", img: catHandTools },
  { title: "Welding Plants", desc: "Welding machines and fabrication essentials", img: weldingPlant },
  { title: "Generators", desc: "Reliable power backup for home and industry", img: generator },
  { title: "Water Pumps & Electric Motors", desc: "Pumps and motors for irrigation and supply", img: catWaterMotor },
  { title: "Fasteners", desc: "Bolts, nuts, screws, and fixing solutions", img: fastners },
  { title: "Pallet Trucks", desc: "Material handling and lifting solutions for warehouses", img: palletTrucks },
    { title: "Drilling & Tooling Bits", desc: "Bits and accessories for precise drilling", img: drillingToolingBit },
  { title: "Cleaning Machines & Equipment", desc: "Industrial cleaning machines and solutions", img: cleaningMachine },
  { title: "Lifting Machines", desc: "Material handling and lifting solutions", img: catAccessories },
];

const CategoriesSection = () => {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">
          Our Product Categories
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.title}
              href="#"
              className="group relative overflow-hidden bg-card industrial-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold uppercase text-foreground">
                  {cat.title}
                </h3>
                <p className="mt-1 font-body text-sm text-muted-foreground">{cat.desc}</p>
                {/* Red underline animation */}
                <div className="mt-3 h-[3px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
