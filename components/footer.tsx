import { Instagram, Facebook, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-secondary">BELLA NAILS</h3>
            <p className="text-white/80">
              Sua beleza em primeiro lugar. Esmaltes de qualidade premium para expressar sua personalidade única.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Produtos</h4>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Esmaltes Clássicos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Coleção Premium
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Nail Art
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Acessórios
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Atendimento</h4>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Trocas e Devoluções
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Frete e Entrega
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Newsletter</h4>
            <p className="text-white/80">Receba novidades e ofertas exclusivas</p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-secondary"
              />
              <Button className="w-full bg-secondary hover:bg-secondary/90">Inscrever-se</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/60">
          <p>&copy; 2024 Bella Nails. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
