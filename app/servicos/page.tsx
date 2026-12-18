import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Home, Key, FileSearch, TrendingUp, Building2, Handshake, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Home,
    title: "Venda de Imóveis",
    description: "Assessoria completa na venda do seu imóvel, desde a avaliação até a assinatura do contrato.",
    features: [
      "Avaliação de mercado precisa",
      "Divulgação em portais premium",
      "Fotografia profissional",
      "Assessoria jurídica completa",
      "Negociação especializada",
    ],
  },
  {
    icon: Key,
    title: "Locação",
    description: "Encontre o imóvel ideal para alugar com toda segurança e agilidade que você precisa.",
    features: [
      "Análise de crédito do locatário",
      "Contrato seguro e transparente",
      "Vistoria detalhada",
      "Administração de aluguel",
      "Suporte ao proprietário",
    ],
  },
  {
    icon: FileSearch,
    title: "Avaliação de Imóveis",
    description: "Avaliação profissional do seu imóvel com análise de mercado e documentação completa.",
    features: [
      "Laudo técnico completo",
      "Análise comparativa de mercado",
      "Precificação estratégica",
      "Relatório fotográfico",
      "Consultoria personalizada",
    ],
  },
  {
    icon: TrendingUp,
    title: "Investimentos Imobiliários",
    description: "Consultoria especializada para investir em imóveis com alto potencial de valorização.",
    features: [
      "Análise de rentabilidade",
      "Identificação de oportunidades",
      "Estudo de viabilidade",
      "Diversificação de portfólio",
      "Acompanhamento pós-venda",
    ],
  },
  {
    icon: Building2,
    title: "Administração de Imóveis",
    description: "Gestão completa do seu patrimônio imobiliário com transparência e eficiência.",
    features: [
      "Cobrança de aluguéis",
      "Manutenção preventiva",
      "Relatórios mensais",
      "Gestão de inadimplência",
      "Reajustes e renovações",
    ],
  },
  {
    icon: Handshake,
    title: "Consultoria Imobiliária",
    description: "Orientação especializada para todas as suas decisões no mercado imobiliário.",
    features: [
      "Planejamento patrimonial",
      "Due diligence imobiliária",
      "Orientação fiscal",
      "Mediação de conflitos",
      "Assessoria em leilões",
    ],
  },
]

export default function ServicosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm mb-4">Excelência em cada detalhe</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-secondary-foreground mb-6">
              Nossos Serviços
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Oferecemos uma gama completa de serviços imobiliários para atender todas as suas necessidades, desde a
              compra e venda até a administração completa do seu patrimônio.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 bg-card rounded-lg border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                    <service.icon size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl font-semibold text-card-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-sm text-muted-foreground">
                          <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Precisa de ajuda para escolher o serviço ideal?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Nossa equipe está pronta para entender suas necessidades e oferecer a melhor solução para você.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-base" asChild>
                <Link href="/#contato">Fale Conosco</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                (11) 99999-9999
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
