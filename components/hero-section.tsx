import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-secondary text-white overflow-hidden">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">
                SUA BELEZA
                <br />
                <span className="text-secondary">COLORIDA</span>
              </h2>
              <p className="text-xl text-white/90 max-w-lg text-pretty">
                Descubra nossa coleção exclusiva de esmaltes com cores vibrantes que expressam sua personalidade única.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Ver Coleção
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                [Simulador de Cores]
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="/elegant-woman-showing-colorful-nail-polish-collect.jpg"
              alt="Coleção de esmaltes"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
