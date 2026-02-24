import Header from "@/components/Header";

const Vitrine = () => {
  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      <Header />
      {/* Spacer for fixed header */}
      <div className="h-20 shrink-0" />
      <iframe
        src="https://rochaemarcelle.egestor.com.br/vitrine/"
        className="w-full flex-1 border-none"
        style={{ height: "calc(100vh - 80px - 63px)" }}
        title="Demonstração de Vitrine"
        allowFullScreen
      />
    </div>
  );
};

export default Vitrine;
