import { Home, Key, FileSearch, TrendingUp } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Venda de Imóveis",
    description: "Assessoria completa na venda do seu imóvel, desde a avaliação até a assinatura do contrato.",
  },
  {
    icon: Key,
    title: "Locação",
    description: "Encontre o imóvel ideal para alugar com toda segurança e agilidade que você precisa.",
  },
  {
    icon: FileSearch,
    title: "Avaliação",
    description: "Avaliação profissional do seu imóvel com análise de mercado e documentação completa.",
  },
  {
    icon: TrendingUp,
    title: "Investimentos",
    description: "Consultoria especializada para investir em imóveis com alto potencial de valorização.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm mb-4">O que fazemos</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-secondary-foreground">Nossos Serviços</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="text-center p-8 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                <service.icon size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-card-foreground mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
