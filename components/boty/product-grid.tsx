"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "./cart-context"

type Category = "classic" | "infused" | "specialty"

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
    category: "classic" as Category
  },
  {
    id: "a2-ghee",
    name: "A2 Gir Cow Ghee",
    description: "Premium Gir cow A2 milk ghee",
    price: 32,
    originalPrice: null,
    image: "/images/products/ghee-a2.jpg",
    badge: "New",
    category: "classic" as Category
  },
  {
    id: "gift-set",
    name: "Suanaya Gift Set",
    description: "Three artisan ghee varieties",
    price: 68,
    originalPrice: 78,
    image: "/images/products/ghee-gift-set.jpg",
    badge: "Sale",
    category: "classic" as Category
  },
  {
    id: "honey-ghee",
    name: "Honey Ghee",
    description: "Raw honey infused golden ghee",
    price: 28,
    originalPrice: null,
    image: "/images/products/ghee-honey.jpg",
    badge: null,
    category: "classic" as Category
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
    category: "infused" as Category
  },
  {
    id: "herbal-ghee",
    name: "Herbal Ghee",
    description: "Tulsi & ashwagandha infused",
    price: 30,
    originalPrice: null,
    image: "/images/products/ghee-herbal.jpg",
    badge: null,
    category: "infused" as Category
  },
  {
    id: "garlic-ghee",
    name: "Garlic Ghee",
    description: "Roasted garlic flavored ghee",
    price: 26,
    originalPrice: null,
    image: "/images/products/ghee-garlic.jpg",
    badge: "New",
    category: "infused" as Category
  },
  {
    id: "turmeric-pepper-ghee",
    name: "Turmeric Pepper Ghee",
    description: "Golden milk inspired blend",
    price: 30,
    originalPrice: 36,
    image: "/images/products/ghee-turmeric.jpg",
    badge: "Sale",
    category: "infused" as Category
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
    category: "specialty" as Category
  },
  {
    id: "brahmi-ghee",
    name: "Brahmi Ghee",
    description: "Mind-nourishing ayurvedic ghee",
    price: 34,
    originalPrice: null,
    image: "/images/products/ghee-herbal.jpg",
    badge: null,
    category: "specialty" as Category
  },
  {
    id: "saffron-ghee",
    name: "Saffron Ghee",
    description: "Kesar-infused luxury ghee",
    price: 42,
    originalPrice: null,
    image: "/images/products/ghee-honey.jpg",
    badge: "Bestseller",
    category: "specialty" as Category
  },
  {
    id: "triphala-ghee",
    name: "Triphala Ghee",
    description: "Digestive wellness ghee",
    price: 32,
    originalPrice: null,
    image: "/images/products/ghee-classic.jpg",
    badge: null,
    category: "specialty" as Category
  }
]

const categories = [
  { value: "classic" as Category, label: "Classic" },
  { value: "infused" as Category, label: "Infused" },
  { value: "specialty" as Category, label: "Specialty" }
]

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("classic")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()
  
  const filteredProducts = products.filter(product => product.category === selectedCategory)

  const handleCategoryChange = (category: Category) => {
    if (category !== selectedCategory) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSelectedCategory(category)
        setTimeout(() => {
          setIsTransitioning(false)
        }, 50)
      }, 300)
    }
  }

  useEffect(() => {
    products.forEach((product) => {
      const img = new window.Image()
      img.src = product.image
    })
  }, [])

  useEffect(() => {
    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      gridObserver.observe(gridRef.current)
    }

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    return () => {
      if (gridRef.current) {
        gridObserver.unobserve(gridRef.current)
      }
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            Our Collection
          </span>
          <h2 className={`font-serif leading-tight text-foreground mb-4 text-balance text-7xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            Perfectly golden
          </h2>
          <p className={`text-lg text-muted-foreground max-w-md mx-auto ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.6s', animationFillMode: 'forwards' } : {}}>
            Handcrafted ghee varieties for every kitchen and wellness ritual
          </p>
        </div>

        {/* Segmented Control */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-background rounded-full p-1 gap-1 relative">
            <div
              className="absolute top-1 bottom-1 bg-foreground rounded-full transition-all duration-300 ease-out shadow-sm"
              style={{
                left: selectedCategory === 'classic' ? '4px' : selectedCategory === 'infused' ? 'calc(33.333% + 2px)' : 'calc(66.666%)',
                width: 'calc(33.333% - 4px)'
              }}
            />
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategoryChange(category.value)}
                className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div 
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <Link
              key={`${selectedCategory}-${product.id}`}
              href={`/product/${product.id}`}
              className={`group transition-all duration-500 ease-out ${
                isVisible && !isTransitioning ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: isTransitioning ? '0ms' : `${index * 80}ms` }}
            >
              <div className="bg-background rounded-3xl overflow-hidden suanaya-shadow suanaya-transition group-hover:scale-[1.02]">
                {/* Image */}
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover suanaya-transition group-hover:scale-105"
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
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 suanaya-transition suanaya-shadow"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      addItem({
                        id: product.id,
                        name: product.name,
                        description: product.description,
                        price: product.price,
                        image: product.image
                      })
                    }}
                    aria-label="Add to cart"
                  >
                    <ShoppingBag className="w-4 h-4 text-foreground" />
                  </button>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-serif text-lg text-foreground mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide suanaya-transition hover:bg-foreground/5"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
