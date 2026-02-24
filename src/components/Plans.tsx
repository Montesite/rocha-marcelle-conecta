import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import plansBg from "@/assets/plans-bg.jpg";
import imgBanheiro from "@/assets/result-banheiro.jpg";

const Plans = () => {
  return (
    <section
      id="planos"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${plansBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/70" />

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
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="max-w-2xl mx-auto text-primary-foreground/80">
            Assine nosso clube e tenha acesso a descontos exclusivos em serviços e materiais de manutenção.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
          {/* Imagem lateral */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <img
              src={imgBanheiro}
              alt="Resultado de manutenção residencial"
              className="rounded-xl shadow-2xl w-full object-cover aspect-[3/4]"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
          <div className="relative bg-black/40 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-secondary overflow-hidden">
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
                <span className="text-4xl font-heading font-bold text-secondary">R$ 39,90</span>
                <span className="text-primary-foreground/60 text-sm">/mês</span>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Hora técnica por apenas R$ 60,00",
                  "Qualquer categoria técnica inclusa",
                  "Desconto na compra de materiais",
                  "Manutenção preventiva e corretiva",
                  "Atendimento prioritário",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-primary-foreground/90">
                    <Check className="text-secondary shrink-0 mt-0.5" size={18} />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/5541985033339?text=Olá! Gostaria de saber mais sobre o clube de descontos."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-secondary text-secondary-foreground font-bold py-4 rounded-lg text-center hover:brightness-110 transition-all"
              >
                Quero assinar
              </a>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
