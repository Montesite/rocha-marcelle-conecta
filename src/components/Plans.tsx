import { motion } from "framer-motion";
import { Check, Star, Sparkles } from "lucide-react";
import plansBg from "@/assets/plans-bg.jpg";
import imgBanheiro from "@/assets/result-banheiro.jpg";

const Plans = () => {
  return (
    <section
      id="planos"
      className="section-padding relative overflow-hidden"
      style={{
        backgroundImage: `url(${plansBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      {/* Decorative sparkles */}
      <motion.div
        className="absolute top-20 right-20"
        animate={{ opacity: [0.3, 0.7, 0.3], rotate: [0, 180, 360] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Sparkles className="text-secondary/20" size={40} />
      </motion.div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Clube de descontos
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "4rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto mb-6 rounded-full"
          />
          <p className="max-w-2xl mx-auto text-primary-foreground/80">
            Assine nosso clube e tenha acesso a descontos exclusivos em serviços e materiais de manutenção.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
          {/* Imagem lateral */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden md:block overflow-hidden rounded-xl"
          >
            <motion.img
              src={imgBanheiro}
              alt="Resultado de manutenção residencial"
              className="w-full object-cover aspect-[3/4] rounded-xl shadow-2xl"
              loading="lazy"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          >
            <div className="relative bg-black/40 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-secondary overflow-hidden pulse-glow">
              {/* Badge */}
              <div className="bg-secondary text-secondary-foreground text-center py-2 font-heading font-bold text-sm flex items-center justify-center gap-2">
                <Star size={16} />
                Plano recomendado
              </div>

              <div className="p-8">
                <h3 className="font-heading font-bold text-primary-foreground text-2xl mb-2">
                  Clube de manutenção
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <motion.span
                    className="text-4xl font-heading font-bold text-secondary"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    R$ 39,90
                  </motion.span>
                  <span className="text-primary-foreground/60 text-sm">/mês</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {[
                    "Hora técnica por apenas R$ 60,00",
                    "Qualquer categoria técnica inclusa",
                    "Desconto na compra de materiais",
                    "Manutenção preventiva e corretiva",
                    "Atendimento prioritário",
                  ].map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-3 text-sm text-primary-foreground/90"
                    >
                      <Check className="text-secondary shrink-0 mt-0.5" size={18} />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href="https://wa.me/5541985033339?text=Olá! Gostaria de saber mais sobre o clube de descontos."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-secondary text-secondary-foreground font-bold py-4 rounded-lg text-center hover:brightness-110 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Quero assinar
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
