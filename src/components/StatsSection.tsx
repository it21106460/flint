import { motion } from "framer-motion";
import { Building2, Package, Users, Award } from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "25+",
    label: "Years in Business",
  },
  {
    icon: Package,
    value: "5000+",
    label: "Products Delivered",
  },
  {
    icon: Users,
    value: "2000+",
    label: "Happy Customers",
  },
  {
    icon: Award,
    value: "100%",
    label: "Quality Assured",
  },
];

const StatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-accent/50 bg-accent/10 text-accent">
                <stat.icon className="h-7 w-7" />
              </div>
              <p className="mt-4 font-heading text-3xl font-bold uppercase text-primary-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 font-body text-sm text-primary-foreground/70">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
