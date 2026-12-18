import Link from "next/link"
import { Instagram, Facebook, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-bold tracking-tight">
              HABITAT<span className="text-primary">.</span>
            </Link>
            <p className="mt-4 text-background/70 max-w-md leading-relaxed">
              Imobiliária boutique especializada em propriedades de alto padrão. Transformando sonhos em realidade desde
              2009.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#imoveis" className="text-background/70 hover:text-background transition-colors">
                  Imóveis
                </Link>
              </li>
              <li>
                <Link href="#servicos" className="text-background/70 hover:text-background transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="#sobre" className="text-background/70 hover:text-background transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="#contato" className="text-background/70 hover:text-background transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <ul className="space-y-3 text-background/70">
              <li>(11) 99999-9999</li>
              <li>contato@habitat.com.br</li>
              <li>
                Av. Paulista, 1000
                <br />
                São Paulo, SP
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">© 2025 Habitat Imóveis. Todos os direitos reservados.</p>
          <p className="text-background/50 text-sm">CRECI: 12345-J</p>
        </div>
      </div>
    </footer>
  )
}
