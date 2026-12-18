import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bed, Bath, Square, MapPin } from "lucide-react"

const properties = [
  {
    id: 1,
    title: "Casa em Condomínio Fechado",
    location: "Alphaville, São Paulo",
    price: "R$ 2.850.000",
    image: "/luxury-house-with-pool-modern-architecture.jpg",
    bedrooms: 4,
    bathrooms: 5,
    area: 380,
    type: "Venda",
  },
  {
    id: 2,
    title: "Apartamento de Alto Padrão",
    location: "Jardins, São Paulo",
    price: "R$ 18.500/mês",
    image: "/luxury-apartment-living-room-modern-interior.jpg",
    bedrooms: 3,
    bathrooms: 4,
    area: 220,
    type: "Aluguel",
  },
  {
    id: 3,
    title: "Cobertura Duplex",
    location: "Leblon, Rio de Janeiro",
    price: "R$ 5.200.000",
    image: "/penthouse-terrace-ocean-view-luxury.jpg",
    bedrooms: 5,
    bathrooms: 6,
    area: 450,
    type: "Venda",
  },
  {
    id: 4,
    title: "Casa de Campo",
    location: "Campos do Jordão, SP",
    price: "R$ 3.900.000",
    image: "/country-house-mountain-view-cozy-architecture.jpg",
    bedrooms: 6,
    bathrooms: 5,
    area: 520,
    type: "Venda",
  },
]

export function FeaturedProperties() {
  return (
    <section id="imoveis" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm mb-4">Portfólio Exclusivo</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Imóveis em Destaque</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((property) => (
            <Card
              key={property.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{property.type}</Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin size={14} />
                  <span>{property.location}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-4">{property.title}</h3>
                <div className="flex items-center gap-6 text-muted-foreground text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{property.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{property.bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square size={16} />
                    <span>{property.area}m²</span>
                  </div>
                </div>
                <p className="font-serif text-2xl font-bold text-primary">{property.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors underline underline-offset-4">
            Ver todos os imóveis →
          </button>
        </div>
      </div>
    </section>
  )
}
