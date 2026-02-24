import { motion } from "framer-motion";
import {
  Zap, Droplets, Flame, Paintbrush, Wrench, LayoutGrid, Hammer, ClipboardCheck, ShoppingBag, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import servicesBg from "@/assets/services-bg.jpg";

const categories = [
  { icon: Zap, title: "Elétrica", items: ["Instalações residenciais e prediais", "Manutenção corretiva e preventiva", "Quadros elétricos e adequações NBR 5410", "Sistemas de CFTV", "Casas de bombas"] },
  { icon: Droplets, title: "Hidráulica", items: ["Serviços hidráulicos residenciais", "Substituição de prumadas e tubulações", "Correção de vazamentos", "Louças e metais sanitários", "Bombas hidráulicas"] },
  { icon: Flame, title: "Gás", items: ["Instalação e manutenção de sistemas de gás", "Conversão GN e GLP", "Teste de estanqueidade", "Fogões, cooktops e aquecedores"] },
  { icon: Paintbrush, title: "Pintura", items: ["Pintura residencial e predial", "Preparação de superfícies", "Instalação de rodapés"] },
  { icon: LayoutGrid, title: "Revestimentos", items: ["Cerâmicos e porcelanato", "Rejuntamento e substituição", "Contrapiso, soleiras e peitoris"] },
  { icon: Wrench, title: "Reparos gerais", items: ["Montagem e conserto de móveis", "Suportes e prateleiras", "Eletrodomésticos", "Forros de gesso e drywall", "Reparos em paredes"] },
  { icon: Hammer, title: "Reformas", items: ["Pequenas reformas residenciais", "Manutenção predial", "Serviços por hora técnica"] },
  { icon: ClipboardCheck, title: "Inspeções", items: ["Inspeções técnicas", "Relatórios técnicos", "Manutenção preventiva residencial", "Manutenção preventiva para condomínios"] },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5 } as const,
  }),
};

const Services = () => {
  return (
    <section
      id="servicos"
      className="section-padding relative overflow-hidden"
      style={{
        backgroundImage: `url(${servicesBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/80" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-secondary/30 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-20 bg-gradient-to-b from-secondary/20 to-transparent" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Nossos serviços
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "4rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto mb-6 rounded-full"
          />
          <p className="max-w-2xl mx-auto text-primary-foreground/70">
            Atuamos de forma integrada, oferecendo soluções técnicas organizadas e profissionais para residências, condomínios e empresas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-card/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-primary-foreground/10 hover:border-secondary/40 hover:bg-card/20 transition-all duration-300 hover-glow"
            >
              <motion.div
                className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-all duration-300"
                whileHover={{ rotate: 10, scale: 1.1 }}
              >
                <cat.icon className="text-secondary" size={24} />
              </motion.div>
              <h3 className="font-heading font-bold text-primary-foreground mb-3">{cat.title}</h3>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="text-sm text-primary-foreground/70 flex items-start gap-2">
                    <span className="text-secondary mt-1 text-xs">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Vitrine CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative rounded-2xl overflow-hidden border border-secondary/30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-secondary/5 to-secondary/20" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                <ShoppingBag size={16} />
                Vitrine de Produtos
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-primary-foreground mb-3">
                Materiais e produtos para sua obra
              </h3>
              <p className="text-primary-foreground/70 max-w-lg text-sm sm:text-base">
                Além dos nossos serviços, oferecemos uma linha completa de produtos da construção civil. Confira nossa vitrine e encontre tudo o que precisa em um só lugar.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.08, y: -4 }} whileTap={{ scale: 0.95 }} className="shrink-0">
              <Link
                to="/vitrine"
                className="group inline-flex items-center gap-3 bg-secondary text-secondary-foreground font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 hover:shadow-[0_8px_30px_hsl(var(--secondary)/0.5)] transition-all duration-300"
              >
                <ShoppingBag size={22} className="group-hover:rotate-12 transition-transform duration-300" />
                Conferir vitrine
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
