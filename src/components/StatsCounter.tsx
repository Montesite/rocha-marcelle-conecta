import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Wrench, Home, Clock, Award } from "lucide-react";

const stats = [
  { icon: Wrench, value: 30, suffix: "+", label: "Tipos de serviços" },
  { icon: Home, value: 500, suffix: "+", label: "Imóveis atendidos" },
  { icon: Clock, value: 5, suffix: " anos", label: "De experiência" },
  { icon: Award, value: 100, suffix: "%", label: "Comprometimento" },
];

const CounterNumber = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary">
      {count}{suffix}
    </span>
  );
};

const StatsCounter = () => {
  return (
    <section className="relative py-10 sm:py-16 bg-primary overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center group"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors duration-300 group-hover:scale-110 transform">
                <stat.icon className="text-secondary" size={22} />
              </div>
              <CounterNumber value={stat.value} suffix={stat.suffix} />
              <p className="text-primary-foreground/60 text-sm mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
