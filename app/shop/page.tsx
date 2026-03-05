"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, Settings, X } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"

const products = [
  // Classic
  {
    id: "classic-ghee",
    name: "Classic Desi Ghee",
    description: "Traditional A2 cow bilona ghee",
    price: 24,
    originalPrice: null,
    image: "/images/products/ghee-classic.jpg",
    badge: "Bestseller",
    category: "classic"
  },
  {
    id: "a2-ghee",
    name: "A2 Gir Cow Ghee",
    description: "Premium Gir cow A2 milk ghee",
    price: 32,
    originalPrice: null,
    image: "/images/products/ghee-a2.jpg",
    badge: "New",
    category: "classic"
  },
  {
    id: "honey-ghee",
    name: "Honey Ghee",
    description: "Raw honey infused golden ghee",
    price: 28,
    originalPrice: null,
    image: "/images/products/ghee-honey.jpg",
    badge: null,
    category: "classic"
  },
  // Infused
  {
    id: "turmeric-ghee",
    name: "Turmeric Ghee",
    description: "Haldi-infused golden wellness",
    price: 28,
    originalPrice: null,
    image: "/images/products/ghee-turmeric.jpg",
    badge: "Bestseller",
    category: "infused"
  },
  {
    id: "herbal-ghee",
    name: "Herbal Ghee",
    description: "Tulsi & ashwagandha infused",
    price: 30,
    originalPrice: null,
    image: "/images/products/ghee-herbal.jpg",
    badge: null,
    category: "infused"
  },
  {
    id: "garlic-ghee",
    name: "Garlic Ghee",
    description: "Roasted garlic flavored ghee",
    price: 26,
    originalPrice: null,
    image: "/images/products/ghee-garlic.jpg",
    badge: "New",
    category: "infused"
  },
  {
    id: "turmeric-pepper-ghee",
    name: "Turmeric Pepper Ghee",
    description: "Golden milk inspired blend",
    price: 30,
    originalPrice: 36,
    image: "/images/products/ghee-turmeric.jpg",
    badge: "Sale",
    category: "infused"
  },
  // Specialty
  {
    id: "panchamrit-ghee",
    name: "Panchamrit Ghee",
    description: "Sacred five-nectar blend",
    price: 36,
    originalPrice: null,
    image: "/images/products/ghee-a2.jpg",
    badge: "New",
    category: "specialty"
  },
  {
    id: "brahmi-ghee",
    name: "Brahmi Ghee",
    description: "Mind-nourishing ayurvedic ghee",
    price: 34,
    originalPrice: null,
    image: "/images/products/ghee-herbal.jpg",
    badge: null,
    category: "specialty"
  },
  {
    id: "saffron-ghee",
    name: "Saffron Ghee",
    description: "Kesar-infused luxury ghee",
    price: 42,
    originalPrice: null,
    image: "/images/products/ghee-honey.jpg",
    badge: "Bestseller",
    category: "specialty"
  },
  {
    id: "triphala-ghee",
    name: "Triphala Ghee",
    description: "Digestive wellness ghee",
    price: 32,
    originalPrice: null,
    image: "/images/products/ghee-classic.jpg",
    badge: null,
    category: "specialty"
  },
  // Gift Sets
  {
    id: "gift-set",
    name: "Suanaya Gift Set",
    description: "Three artisan ghee varieties",
    price: 68,
    originalPrice: 78,
    image: "/images/products/ghee-gift-set.jpg",
    badge: "Sale",
    category: "gifts"
  }
]

const categories = ["all", "classic", "infused", "specialty", "gifts"]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(p => p.category === selectedCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      observer.observe(gridRef.current)
    }

    return () => {
      if (gridRef.current) {
        observer.unobserve(gridRef.current)
      }
    }
  }, [])

  useEffect(() => {
    setIsVisible(false)
    const timer = setTimeout(() => setIsVisible(true), 50)
    return () => clearTimeout(timer)
  }, [selectedCategory])

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block">
              Our Collection
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 text-balance">
              Shop All Ghee
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Discover our complete range of handcrafted Ayurvedic ghee
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between mb-10 pb-6 border-b border-border/50">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden inline-flex items-center gap-2 text-sm text-foreground"
            >
              <Settings className="w-4 h-4" />
              Filters
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm capitalize suanaya-transition bg-popover ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground/70 hover:text-foreground suanaya-shadow"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <span className="text-sm text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-background">
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-serif text-2xl text-foreground">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-foreground/70 hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setShowFilters(false)
                      }}
                      className={`w-full px-6 py-4 rounded-2xl text-left capitalize suanaya-transition ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground suanaya-shadow"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div 
            ref={gridRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id}
                product={product}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

function ProductCard({ 
  product, 
  index, 
  isVisible 
}: { 
  product: typeof products[0]
  index: number
  isVisible: boolean
}) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <Link
      href={`/product/${product.id}`}
      className={`group transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="bg-card rounded-3xl overflow-hidden suanaya-shadow suanaya-transition group-hover:scale-[1.02]">
        <div className="relative aspect-square bg-muted overflow-hidden">
          <div 
            className={`absolute inset-0 bg-gradient-to-br from-muted via-muted/50 to-muted animate-pulse transition-opacity duration-500 ${
              imageLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
          
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className={`object-cover suanaya-transition group-hover:scale-105 transition-opacity duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs tracking-wide ${
                product.badge === "Sale"
                  ? "bg-destructive/10 text-destructive"
                  : product.badge === "New"
                  ? "bg-primary/10 text-primary"
                  : "bg-accent/20 text-accent-foreground"
              }`}
            >
              {product.badge}
            </span>
          )}
          <button
            type="button"
            className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 suanaya-transition suanaya-shadow"
            onClick={(e) => {
              e.preventDefault()
            }}
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="font-serif text-xl text-foreground mb-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
          <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
