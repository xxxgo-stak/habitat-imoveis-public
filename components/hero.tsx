import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-primary">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-primary" />

      <div className="container mx-auto px-6 pt-24 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary-foreground/80 uppercase tracking-[0.3em] text-sm mb-6">( Imobiliária )</p>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-8 leading-tight text-balance">
            HABITAT
            <span className="text-primary-foreground/60">©</span>
          </h1>

          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Encontre o imóvel dos seus sonhos. Especialistas em propriedades exclusivas que combinam elegância, conforto
            e localização privilegiada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-base"
            >
              <Search className="mr-2 h-5 w-5" />
              Buscar Imóveis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-base bg-transparent"
            >
              Ver Projetos
            </Button>
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
            <img src="/luxury-modern-house-with-warm-tones-architecture.jpg" alt="Casa de alto padrão" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
