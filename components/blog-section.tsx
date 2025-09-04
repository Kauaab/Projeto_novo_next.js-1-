import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Tendências de Nail Art para 2024",
    excerpt: "Descubra as principais tendências em nail art que estão dominando as redes sociais.",
    image: "/nail-art-trends-2024-colorful-designs.jpg",
    category: "Tendências",
    date: "15 Mar 2024",
  },
  {
    id: 2,
    title: "Como Fazer suas Unhas Durarem Mais",
    excerpt: "Dicas profissionais para manter seu esmalte perfeito por mais tempo.",
    image: "/nail-care-tips-long-lasting-manicure.jpg",
    category: "Dicas",
    date: "12 Mar 2024",
  },
  {
    id: 3,
    title: "Cores Ideais para Cada Tom de Pele",
    excerpt: "Guia completo para escolher as cores de esmalte que mais valorizam você.",
    image: "/nail-polish-colors-skin-tone-guide.jpg",
    category: "Guias",
    date: "10 Mar 2024",
  },
]

export function BlogSection() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">SAIBA TUDO SOBRE</h2>
          <h3 className="text-3xl font-bold mb-4">TENDÊNCIAS E DICAS</h3>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Fique por dentro das últimas novidades do mundo das unhas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post) => (
            <Card key={post.id} className="bg-white text-foreground overflow-hidden hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary">{post.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-balance">{post.title}</h3>
                  <p className="text-muted-foreground text-pretty">{post.excerpt}</p>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="ghost" className="p-0 h-auto font-semibold text-primary hover:text-primary/80">
                  Ler mais <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="secondary" size="lg" className="px-8">
            Acessar Blog
          </Button>
        </div>
      </div>
    </section>
  )
}
