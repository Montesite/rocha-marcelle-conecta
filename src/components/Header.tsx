import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Planos", href: "#planos" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary shadow-lg"
          : "bg-primary/95"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="#inicio" onClick={() => handleClick("#inicio")} className="flex items-center gap-2">
          <img src={logo} alt="Logo Rocha & Marcelle Serviços" className="h-12 w-auto" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleClick(item.href)}
              className="text-primary-foreground/80 hover:text-secondary font-medium text-sm tracking-wide transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://wa.me/5541985033339"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary text-secondary-foreground font-semibold px-5 py-2 rounded-md text-sm hover:brightness-110 transition-all"
          >
            Fale conosco
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <nav className="md:hidden bg-primary border-t border-primary-foreground/10 px-4 pb-4" aria-label="Navegação mobile">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleClick(item.href)}
              className="block w-full text-left text-primary-foreground/80 hover:text-secondary py-3 font-medium transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://wa.me/5541985033339"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-2 bg-secondary text-secondary-foreground font-semibold px-5 py-3 rounded-md text-center hover:brightness-110 transition-all"
          >
            Fale conosco
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
