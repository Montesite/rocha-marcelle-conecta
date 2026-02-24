import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ctaItems = [
  "Elétrica",
  "Hidráulica",
  "Pintura",
  "Gás",
  "Reformas",
  "Revestimentos",
  "Inspeções",
  "Manutenção",
];

const ScrollingBanner = () => {
  return (
    <section className="py-3 sm:py-6 bg-secondary overflow-hidden">
      <div className="flex animate-[scroll_20s_linear_infinite] whitespace-nowrap">
        {[...ctaItems, ...ctaItems, ...ctaItems].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 sm:gap-3 mx-3 sm:mx-6 text-secondary-foreground font-heading font-semibold text-sm sm:text-lg"
          >
            {item}
            <ArrowRight size={16} className="opacity-50" />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
};

export default ScrollingBanner;
