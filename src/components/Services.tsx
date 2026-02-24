import { motion } from "framer-motion";
import {
  Zap, Droplets, Flame, Paintbrush, Wrench, LayoutGrid, Hammer, ClipboardCheck,
} from "lucide-react";
import servicesBg from "@/assets/services-bg.jpg";
import imgEletrica from "@/assets/service-eletrica.jpg";
import imgHidraulica from "@/assets/service-hidraulica.jpg";
import imgPintura from "@/assets/service-pintura.jpg";
import imgBanheiro from "@/assets/result-banheiro.jpg";

const categories = [
  {
    icon: Zap,
    title: "Elétrica",
    items: [
      "Instalações residenciais e prediais",
      "Manutenção corretiva e preventiva",
      "Quadros elétricos e adequações NBR 5410",
      "Sistemas de CFTV",
      "Casas de bombas",
    ],
  },
  {
    icon: Droplets,
    title: "Hidráulica",
    items: [
      "Serviços hidráulicos residenciais",
      "Substituição de prumadas e tubulações",
      "Correção de vazamentos",
      "Louças e metais sanitários",
      "Bombas hidráulicas",
    ],
  },
  {
    icon: Flame,
    title: "Gás",
    items: [
      "Instalação e manutenção de sistemas de gás",
      "Conversão GN e GLP",
      "Teste de estanqueidade",
      "Fogões, cooktops e aquecedores",
    ],
  },
  {
    icon: Paintbrush,
    title: "Pintura",
    items: [
      "Pintura residencial e predial",
      "Preparação de superfícies",
      "Instalação de rodapés",
    ],
  },
  {
    icon: LayoutGrid,
    title: "Revestimentos",
    items: [
      "Cerâmicos e porcelanato",
      "Rejuntamento e substituição",
      "Contrapiso, soleiras e peitoris",
    ],
  },
  {
    icon: Wrench,
    title: "Reparos gerais",
    items: [
      "Montagem e conserto de móveis",
      "Suportes e prateleiras",
      "Eletrodomésticos",
      "Forros de gesso e drywall",
      "Reparos em paredes",
    ],
  },
  {
    icon: Hammer,
    title: "Reformas",
    items: [
      "Pequenas reformas residenciais",
      "Manutenção predial",
      "Serviços por hora técnica",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Inspeções",
    items: [
      "Inspeções técnicas",
      "Relatórios técnicos",
      "Manutenção preventiva residencial",
      "Manutenção preventiva para condomínios",
    ],
  },
];

const Services = () => {
  return (
    <section
      id="servicos"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${servicesBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/80" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Nossos serviços
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="max-w-2xl mx-auto text-primary-foreground/70">
            Atuamos de forma integrada, oferecendo soluções técnicas organizadas e profissionais para residências, condomínios e empresas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group bg-card/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 hover:border-secondary/40 hover:bg-card/20 transition-all"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors">
                <cat.icon className="text-secondary" size={24} />
              </div>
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

        {/* Galeria de serviços */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { src: imgEletrica, alt: "Serviço de instalação elétrica" },
            { src: imgHidraulica, alt: "Serviço de manutenção hidráulica" },
            { src: imgPintura, alt: "Serviço de pintura residencial" },
            { src: imgBanheiro, alt: "Banheiro reformado pela equipe" },
          ].map((img) => (
            <div key={img.alt} className="relative overflow-hidden rounded-xl group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </motion.div>

        {/* Products note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 bg-secondary/10 backdrop-blur-sm rounded-xl p-6 md:p-8 text-center border border-secondary/20"
        >
          <h3 className="font-heading font-bold text-primary-foreground mb-2">Também fornecemos materiais</h3>
          <p className="text-primary-foreground/70 text-sm max-w-xl mx-auto">
            Oferecemos a revenda de produtos da área da construção civil que complementam nossos serviços, criando um ecossistema completo de mão de obra e material para maior comodidade.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
