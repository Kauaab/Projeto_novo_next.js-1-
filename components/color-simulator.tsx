import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const nailColors = [
  "#FF69B4",
  "#50C878",
  "#0F52BA",
  "#FFD700",
  "#DC143C",
  "#F5DEB3",
  "#8A2BE2",
  "#FF4500",
  "#32CD32",
  "#FF1493",
  "#00CED1",
  "#FF6347",
]

export function ColorSimulator() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">SIMULADOR DE CORES</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Teste as cores em suas unhas antes de comprar
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="p-8 bg-muted/50">
              <CardContent className="p-0">
                <div className="flex justify-center mb-8">
                  <img src="/hand-with-painted-nails-nail-art-simulator.jpg" alt="Simulador de unhas" className="w-64 h-auto" />
                </div>
                <div className="grid grid-cols-6 gap-3">
                  {nailColors.map((color, index) => (
                    <button
                      key={index}
                      className="w-12 h-12 rounded-full border-2 border-gray-200 hover:border-primary transition-colors shadow-md hover:shadow-lg"
                      style={{ backgroundColor: color }}
                      title={`Cor ${index + 1}`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Como Funciona?</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Escolha a Cor</h4>
                  <p className="text-muted-foreground">Clique em qualquer cor da paleta</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Visualize o Resultado</h4>
                  <p className="text-muted-foreground">Veja como fica em suas unhas</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Compre com Confiança</h4>
                  <p className="text-muted-foreground">Adicione ao carrinho a cor perfeita</p>
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full">
              Começar Simulação
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
