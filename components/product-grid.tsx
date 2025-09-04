import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    id: 1,
    name: "Rosa Elegante",
    price: "R$ 12,90",
    image: "/pink-nail-polish-bottle-elegant.jpg",
    color: "#FF69B4",
    category: "Clássicos",
  },
  {
    id: 2,
    name: "Verde Esmeralda",
    price: "R$ 14,90",
    image: "/emerald-green-nail-polish-bottle-luxury.jpg",
    color: "#50C878",
    category: "Tendências",
  },
  {
    id: 3,
    name: "Azul Safira",
    price: "R$ 13,90",
    image: "/sapphire-blue-nail-polish-bottle-premium.jpg",
    color: "#0F52BA",
    category: "Especiais",
  },
  {
    id: 4,
    name: "Dourado Real",
    price: "R$ 16,90",
    image: "/golden-nail-polish-bottle-luxury-metallic.jpg",
    color: "#FFD700",
    category: "Premium",
  },
  {
    id: 5,
    name: "Vermelho Paixão",
    price: "R$ 12,90",
    image: "/passionate-red-nail-polish-bottle-classic.jpg",
    color: "#DC143C",
    category: "Clássicos",
  },
  {
    id: 6,
    name: "Nude Sofisticado",
    price: "R$ 11,90",
    image: "/nude-beige-nail-polish-bottle-sophisticated.jpg",
    color: "#F5DEB3",
    category: "Neutros",
  },
]

export function ProductGrid() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">MAIS VENDIDOS</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubra os esmaltes favoritos das nossas clientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-secondary">{product.category}</Badge>
                  <div
                    className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-white shadow-lg"
                    style={{ backgroundColor: product.color }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-primary">{product.price}</p>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full" size="lg">
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 bg-transparent">
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  )
}
