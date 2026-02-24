import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";
import teamImg from "@/assets/team.jpg";
import familiaImg from "@/assets/familia-feliz.jpg";

const values = [
  { title: "Clientes", desc: "Encantamos nossos clientes com experiências extraordinárias." },
  { title: "Resultados", desc: "Somos comprometidos e responsáveis com cada entrega." },
  { title: "Sentimento de dono", desc: "Trabalhamos com brilho nos olhos e garantimos soluções." },
  { title: "Qualidade", desc: "Melhoramos continuamente tudo o que está à nossa volta." },
  { title: "Resiliência", desc: "Nos adaptamos a mudanças e persistimos nos obstáculos." },
  { title: "Gente", desc: "Valorizamos as melhores pessoas e o trabalho em equipe." },
];

const About = () => {
  return (
    <section
      id="sobre"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/75" />

      <div className="container mx-auto relative z-10">
        {/* Intro com imagem da equipe */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Sobre a empresa
            </h2>
            <div className="w-16 h-1 bg-secondary mb-6 rounded-full" />
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              A Rocha & Marcelle Serviços nasceu da união entre experiência técnica, visão empreendedora e compromisso com excelência.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed">
              Fundada por Magno S. Rocha e sua esposa, a empresa oferece soluções completas em manutenção e melhorias para residências, condomínios e empresas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={teamImg}
              alt="Ferramentas profissionais de manutenção organizadas"
              className="rounded-xl shadow-2xl w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-secondary-foreground font-heading font-bold text-center text-xs leading-tight px-2">
                Ferramentas profissionais
              </span>
            </div>
          </motion.div>
        </div>

        {/* Mission, Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-primary-foreground/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Target className="text-secondary" size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-primary-foreground">Missão</h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Encantar nossos clientes com atendimento excepcional, com a melhor experiência de contratação de serviços e com entrega de resultados que gerem momentos marcantes em suas vidas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-primary-foreground/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Eye className="text-secondary" size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-primary-foreground">Visão</h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Ser a maior referência em prestação de serviços de manutenção do Brasil.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-secondary" size={24} />
            <h3 className="text-2xl font-heading font-bold text-primary-foreground">Nossos valores</h3>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-primary-foreground/10 hover:shadow-md hover:border-secondary/30 transition-all"
            >
              <h3 className="font-heading font-semibold text-primary-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-primary-foreground/70">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Imagem extra - resultado de trabalho */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          <img
            src={familiaImg}
            alt="Sala de estar moderna renovada"
            className="rounded-xl shadow-2xl w-full object-cover aspect-[4/3]"
            loading="lazy"
          />
          <div>
            <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-4">
              Seu lar merece o melhor cuidado
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              Entendemos que o imóvel funciona como um sistema — e não como setores isolados. Por isso, oferecemos uma atuação integrada que garante resultados completos.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed">
              Atendemos residências, condomínios e empresas com a mesma dedicação e excelência, sempre buscando superar as expectativas dos nossos clientes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
