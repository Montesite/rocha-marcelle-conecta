import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Instagram, ExternalLink } from "lucide-react";
import contactBg from "@/assets/contact-bg.jpg";

const contactItems = [
  { icon: Phone, title: "Telefone / WhatsApp", info: "(41) 98503-3339", href: "https://wa.me/5541985033339" },
  { icon: Mail, title: "E-mail", info: "rochaemarcelle@gmail.com", href: "mailto:rochaemarcelle@gmail.com" },
  { icon: MapPin, title: "Endereço", info: "Rua André De Barros, 459 - 02", href: undefined },
  { icon: Clock, title: "Horário", info: "Seg a Sex: 8h às 18h\nSáb: 8h às 12h", href: undefined },
];

const Contact = () => {
  return (
    <section
      id="contato"
      className="section-padding relative overflow-hidden"
      style={{
        backgroundImage: `url(${contactBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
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
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "4rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto mb-6 rounded-full"
          />
          <p className="max-w-2xl mx-auto text-primary-foreground/70">
            Estamos prontos para atender você. Entre em contato e solicite um orçamento sem compromisso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="text-center group cursor-default"
            >
              <motion.div
                className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/30 transition-all duration-300"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                <item.icon className="text-secondary" size={24} />
              </motion.div>
              <h3 className="font-heading font-semibold text-primary-foreground mb-2 text-sm">{item.title}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-sm hover:text-secondary transition-colors inline-flex items-center gap-1 group/link"
                >
                  {item.info}
                  <ExternalLink size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              ) : (
                <p className="text-primary-foreground/70 text-sm whitespace-pre-line">{item.info}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12"
        >
          {[
            { handle: "@rocha.e.marcelle", url: "https://instagram.com/rocha.e.marcelle" },
            { handle: "@Larideal.serv", url: "https://instagram.com/Larideal.serv" },
          ].map((social) => (
            <motion.a
              key={social.handle}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-all text-sm bg-black/20 px-4 py-2 rounded-full border border-primary-foreground/10 hover:border-secondary/40"
              whileHover={{ scale: 1.05 }}
              aria-label={`Instagram ${social.handle}`}
            >
              <Instagram size={18} /> {social.handle}
            </motion.a>
          ))}
        </motion.div>

        {/* CNPJ */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center text-primary-foreground/40 text-xs mt-12"
        >
          CNPJ: 46.304.962/0001-35
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
