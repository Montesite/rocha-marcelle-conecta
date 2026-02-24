import { motion } from "framer-motion";
import { Phone, Shield, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center pt-20"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-4">
            Rocha & Marcelle Serviços
          </h1>
          <h2 className="text-lg md:text-xl text-primary-foreground/80 mb-8 font-body leading-relaxed">
            Soluções completas em manutenção predial e residencial. Cuidamos do seu imóvel com propósito, qualidade e respeito.
          </h2>
          <p className="text-secondary font-semibold text-sm md:text-base italic mb-8">
            "Manutenção com propósito, qualidade e respeito"
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="https://wa.me/5541985033339"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all"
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
              className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground font-semibold px-8 py-4 rounded-lg text-lg hover:bg-primary-foreground/10 transition-all"
            >
              Nossos serviços
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 text-primary-foreground/70 text-sm">
            <span className="flex items-center gap-2">
              <Shield size={16} className="text-secondary" /> Profissionais qualificados
            </span>
            <span className="flex items-center gap-2">
              <Star size={16} className="text-secondary" /> Atendimento excepcional
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
