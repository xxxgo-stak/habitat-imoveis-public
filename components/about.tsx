export function About() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <img src="/elegant-office-interior-real-estate-agency.jpg" alt="Escritório Habitat" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground p-8 rounded-lg shadow-xl hidden md:block">
              <p className="font-serif text-4xl font-bold">15+</p>
              <p className="text-sm uppercase tracking-wider">Anos de experiência</p>
            </div>
          </div>

          <div>
            <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm mb-4">Sobre nós</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
              Realizando sonhos desde 2009
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-foreground">Habitat Imóveis</strong> é uma imobiliária boutique especializada
                em propriedades de alto padrão. Nossa equipe de profissionais experientes está comprometida em oferecer
                um atendimento personalizado e exclusivo.
              </p>
              <p>
                Com mais de 15 anos no mercado, já ajudamos centenas de famílias a encontrar o lar perfeito. Nosso
                portfólio inclui as melhores localizações e empreendimentos das principais cidades do Brasil.
              </p>
              <p>
                Acreditamos que cada cliente é único, e por isso oferecemos soluções personalizadas que atendem às
                necessidades específicas de cada um.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12">
              <div>
                <p className="font-serif text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Imóveis vendidos</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary">98%</p>
                <p className="text-sm text-muted-foreground">Clientes satisfeitos</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Corretores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
