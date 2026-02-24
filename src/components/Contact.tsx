import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Instagram } from "lucide-react";
import contactBg from "@/assets/contact-bg.jpg";

const Contact = () => {
  return (
    <section
      id="contato"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${contactBg})`,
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
            Entre em contato
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="max-w-2xl mx-auto text-primary-foreground/70">
            Estamos prontos para atender você. Entre em contato e solicite um orçamento sem compromisso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: Phone,
              title: "Telefone / WhatsApp",
              info: "(41) 98503-3339",
              href: "https://wa.me/5541985033339",
            },
            {
              icon: Mail,
              title: "E-mail",
              info: "rochaemarcelle@gmail.com",
              href: "mailto:rochaemarcelle@gmail.com",
            },
            {
              icon: MapPin,
              title: "Endereço",
              info: "Rua André De Barros, 459 - 02",
              href: undefined,
            },
            {
              icon: Clock,
              title: "Horário",
              info: "Seg a Sex: 8h às 18h\nSáb: 8h às 12h",
              href: undefined,
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-secondary" size={24} />
              </div>
              <h3 className="font-heading font-semibold text-primary-foreground mb-2 text-sm">{item.title}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-sm hover:text-secondary transition-colors"
                >
                  {item.info}
                </a>
              ) : (
                <p className="text-primary-foreground/70 text-sm whitespace-pre-line">{item.info}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mt-12"
        >
          <a
            href="https://instagram.com/rocha.e.marcelle"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors text-sm"
            aria-label="Instagram Rocha e Marcelle"
          >
            <Instagram size={20} /> @rocha.e.marcelle
          </a>
          <a
            href="https://instagram.com/Larideal.serv"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors text-sm"
            aria-label="Instagram Larideal Serv"
          >
            <Instagram size={20} /> @Larideal.serv
          </a>
        </motion.div>

        {/* CNPJ */}
        <p className="text-center text-primary-foreground/40 text-xs mt-12">
          CNPJ: 46.304.962/0001-35
        </p>
      </div>
    </section>
  );
};

export default Contact;
