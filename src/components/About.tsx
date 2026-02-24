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

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
};

const About = () => {
  return (
    <section
      id="sobre"
      className="section-padding relative overflow-hidden"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Decorative */}
      <div className="absolute top-10 right-10 w-40 h-40 border border-secondary/10 rounded-full" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border border-secondary/10 rounded-full" />

      <div className="container mx-auto relative z-10">
        {/* Intro com imagem */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Sobre a empresa
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 bg-secondary mb-6 rounded-full"
            />
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              A Rocha & Marcelle Serviços nasceu da união entre experiência técnica, visão empreendedora e compromisso com excelência.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed">
              Fundada por Magno S. Rocha e sua esposa, a empresa oferece soluções completas em manutenção e melhorias para residências, condomínios e empresas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group"
          >
            <img
              src={teamImg}
              alt="Ferramentas profissionais de manutenção organizadas"
              className="rounded-xl shadow-2xl w-full object-cover aspect-[4/3] group-hover:shadow-[0_20px_60px_-15px_rgba(237,129,0,0.3)] transition-shadow duration-500"
              loading="lazy"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="absolute -bottom-4 -right-4 w-20 h-20 sm:w-24 sm:h-24 bg-secondary rounded-xl flex items-center justify-center shadow-lg float-animation"
            >
              <span className="text-secondary-foreground font-heading font-bold text-center text-xs leading-tight px-2">
                Ferramentas profissionais
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Mission, Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30, rotateY: 5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-black/30 backdrop-blur-sm p-5 sm:p-8 rounded-xl shadow-lg border border-primary-foreground/10 hover-lift hover-glow"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center"
              >
                <Target className="text-secondary" size={24} />
              </motion.div>
              <h3 className="text-xl font-heading font-bold text-primary-foreground">Missão</h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Encantar nossos clientes com atendimento excepcional, com a melhor experiência de contratação de serviços e com entrega de resultados que gerem momentos marcantes em suas vidas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: -5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-black/30 backdrop-blur-sm p-5 sm:p-8 rounded-xl shadow-lg border border-primary-foreground/10 hover-lift hover-glow"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center"
              >
                <Eye className="text-secondary" size={24} />
              </motion.div>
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
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="text-secondary" size={24} />
            </motion.div>
            <h3 className="text-2xl font-heading font-bold text-primary-foreground">Nossos valores</h3>
          </div>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={itemVariants}
              className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-primary-foreground/10 hover-lift hover:border-secondary/30 transition-all cursor-default"
              whileHover={{ borderColor: "rgba(237, 129, 0, 0.4)" }}
            >
              <h3 className="font-heading font-semibold text-primary-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-primary-foreground/70">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Imagem extra */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-xl"
          >
            <motion.img
              src={familiaImg}
              alt="Sala de estar moderna renovada"
              className="w-full object-cover aspect-[4/3] rounded-xl shadow-2xl"
              loading="lazy"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-foreground mb-4">
              Seu lar merece o melhor cuidado
            </h3>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "3rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="h-1 bg-secondary mb-6 rounded-full"
            />
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              Entendemos que o imóvel funciona como um sistema — e não como setores isolados. Por isso, oferecemos uma atuação integrada que garante resultados completos.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed">
              Atendemos residências, condomínios e empresas com a mesma dedicação e excelência, sempre buscando superar as expectativas dos nossos clientes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
