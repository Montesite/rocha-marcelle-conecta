import { motion } from "framer-motion";
import { Phone, Shield, Star, CheckCircle, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center pt-20 pb-8 overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      {/* Decorative circles */}
      <motion.div
        className="absolute top-20 right-10 w-48 md:w-72 h-48 md:h-72 rounded-full border border-primary-foreground/5 hidden sm:block"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-40 w-32 md:w-48 h-32 md:h-48 rounded-full border border-secondary/10 hidden sm:block"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl w-full"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "4rem" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mb-6 rounded-full"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-primary-foreground leading-tight mb-4"
          >
            Rocha & Marcelle{" "}
            <span className="text-gradient">Serviços</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/80 mb-6 sm:mb-8 font-body leading-relaxed"
          >
            Soluções completas em manutenção predial e residencial. Cuidamos do seu imóvel com propósito, qualidade e respeito.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-secondary font-semibold text-sm md:text-base italic mb-8"
          >
            "Manutenção com propósito, qualidade e respeito"
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="https://wa.me/5541985033339"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg hover:brightness-110 hover:scale-105 transition-all duration-300 hover-glow"
            >
              <Phone size={20} />
              Solicitar orçamento
            </a>
            <button
              onClick={() => {
                const el = document.querySelector("#servicos");
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground font-semibold px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg hover:bg-primary-foreground/10 hover:border-primary-foreground/60 transition-all duration-300"
            >
              Nossos serviços
            </button>
            <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/vitrine"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 border-2 border-secondary/50 text-secondary font-semibold px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg hover:bg-secondary/20 hover:border-secondary hover:shadow-[0_0_24px_hsl(var(--secondary)/0.4)] transition-all duration-300"
              >
                <ShoppingBag size={20} />
                Ver produtos
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap gap-4 sm:gap-6 text-primary-foreground/70 text-xs sm:text-sm"
          >
            {[
              { icon: Shield, text: "Profissionais qualificados" },
              { icon: Star, text: "Atendimento excepcional" },
              { icon: CheckCircle, text: "Garantia de qualidade" },
            ].map((badge, i) => (
              <motion.span
                key={badge.text}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + i * 0.15 }}
                className="flex items-center gap-2"
              >
                <badge.icon size={16} className="text-secondary" /> {badge.text}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
