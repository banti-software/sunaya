"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, Minus, Plus, ChevronDown, Droplets, Heart, Star, Shield, Check } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"

const products: Record<string, {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  originalPrice: number | null
  image: string
  sizes: string[]
  details: string
  howToUse: string
  ingredients: string
  delivery: string
}> = {
  "classic-ghee": {
    id: "classic-ghee",
    name: "Classic Desi Ghee",
    tagline: "The golden standard of purity",
    description: "Our flagship product. Pure, hand-churned desi ghee made from A2 cow milk using the traditional Bilona method. Rich in flavor, nutrients, and golden goodness.",
    price: 24,
    originalPrice: null,
    image: "/images/products/ghee-classic.jpg",
    sizes: ["250ml", "500ml", "1L"],
    details: "Suanaya Classic Desi Ghee is crafted from the milk of grass-fed Gir and Sahiwal cows. The milk is first converted to curd, then hand-churned using the Bilona method to extract butter, which is slowly simmered over a low flame to produce this liquid gold. Rich in Omega-3 fatty acids, Vitamins A, D, E & K, and CLA (Conjugated Linoleic Acid).",
    howToUse: "Use for cooking, tadka, rotis, rice, or as a daily wellness ritual. Add a spoonful to warm milk before bed for better sleep. Drizzle over dal or khichdi for enhanced flavor and nutrition.",
    ingredients: "100% Pure A2 Cow Milk Ghee (Clarified Butter). No additives, no preservatives, no artificial colors or flavors.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "a2-ghee": {
    id: "a2-ghee",
    name: "A2 Gir Cow Ghee",
    tagline: "Premium heritage breed ghee",
    description: "Made exclusively from the milk of indigenous Gir cows. A2 beta-casein protein rich ghee that is easier to digest and packed with natural goodness.",
    price: 32,
    originalPrice: null,
    image: "/images/products/ghee-a2.jpg",
    sizes: ["250ml", "500ml"],
    details: "Our A2 Gir Cow Ghee comes from free-range Gir cows that graze on organic pastures. Gir cows produce milk with A2 beta-casein protein, which is gentler on the digestive system. This ghee has a rich, nutty flavor and a beautiful golden color that indicates its purity and high nutritional content.",
    howToUse: "Ideal for daily cooking, baking, and as a health supplement. Take 1-2 teaspoons on an empty stomach for digestive wellness. Perfect for traditional Indian recipes that call for pure ghee.",
    ingredients: "100% Pure Gir Cow A2 Milk Ghee. Single-origin, traceable to our partner farms. No additives or preservatives.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "turmeric-ghee": {
    id: "turmeric-ghee",
    name: "Turmeric Ghee",
    tagline: "Golden wellness in every spoonful",
    description: "Our A2 ghee infused with premium Lakadong turmeric and a hint of black pepper for enhanced bioavailability. The ultimate Ayurvedic wellness blend.",
    price: 28,
    originalPrice: null,
    image: "/images/products/ghee-turmeric.jpg",
    sizes: ["250ml", "500ml"],
    details: "Suanaya Turmeric Ghee combines the healing power of Lakadong turmeric (highest curcumin content) with pure A2 ghee and a touch of black pepper (piperine) to maximize absorption. This golden blend supports joint health, immunity, and overall wellness as per Ayurvedic tradition.",
    howToUse: "Add to warm milk for instant golden milk. Use in cooking for anti-inflammatory benefits. Take 1 teaspoon daily on an empty stomach for wellness. Spread on toast or add to smoothies.",
    ingredients: "A2 Cow Milk Ghee, Lakadong Turmeric (Curcuma longa), Black Pepper (Piper nigrum). No artificial additives.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "herbal-ghee": {
    id: "herbal-ghee",
    name: "Herbal Ghee",
    tagline: "Ayurvedic herbs meet golden ghee",
    description: "A powerful Ayurvedic blend of pure A2 ghee infused with tulsi, ashwagandha, and brahmi. Designed to support immunity, stress relief, and mental clarity.",
    price: 30,
    originalPrice: null,
    image: "/images/products/ghee-herbal.jpg",
    sizes: ["250ml", "500ml"],
    details: "Our Herbal Ghee is a traditional Ayurvedic formulation that combines the nourishing properties of A2 cow ghee with three powerful herbs: Tulsi (Holy Basil) for immunity, Ashwagandha for stress relief, and Brahmi for cognitive function. Each herb is carefully infused using traditional methods to preserve its potency.",
    howToUse: "Take 1-2 teaspoons daily, preferably on an empty stomach or with warm milk. Can be used in cooking for added herbal benefits. Apply topically for dry skin relief as per Ayurvedic practice.",
    ingredients: "A2 Cow Milk Ghee, Tulsi (Ocimum tenuiflorum), Ashwagandha (Withania somnifera), Brahmi (Bacopa monnieri). No artificial additives.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "garlic-ghee": {
    id: "garlic-ghee",
    name: "Garlic Ghee",
    tagline: "Bold flavor, pure tradition",
    description: "Slow-roasted garlic infused into our pure A2 ghee. A culinary delight that adds depth and richness to any dish while offering the health benefits of both garlic and ghee.",
    price: 26,
    originalPrice: null,
    image: "/images/products/ghee-garlic.jpg",
    sizes: ["250ml", "500ml"],
    details: "Suanaya Garlic Ghee features carefully roasted garlic cloves slow-infused into pure A2 cow ghee. The result is an aromatic, flavor-packed ghee perfect for cooking enthusiasts. Garlic is known for its cardiovascular benefits, and combined with ghee's healthy fats, this is both delicious and nutritious.",
    howToUse: "Perfect for tadka, sauteing vegetables, making garlic naan, spreading on bread, or drizzling over steamed rice. Adds incredible depth to any savory dish. Store in a cool, dry place.",
    ingredients: "A2 Cow Milk Ghee, Roasted Garlic (Allium sativum). No artificial flavors or preservatives.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "honey-ghee": {
    id: "honey-ghee",
    name: "Honey Ghee",
    tagline: "Nature's sweetest nourishment",
    description: "A divine blend of pure A2 ghee and raw forest honey. Perfect for spreading, drizzling, or as a daily wellness tonic. Sweet, golden, and nourishing.",
    price: 28,
    originalPrice: null,
    image: "/images/products/ghee-honey.jpg",
    sizes: ["250ml", "500ml"],
    details: "Our Honey Ghee combines the richness of A2 cow ghee with raw, unprocessed forest honey. Note: as per Ayurvedic guidelines, this blend is best consumed at room temperature and not heated, as honey should not be cooked. This makes it perfect as a spread or supplement.",
    howToUse: "Spread on toast, rotis, or pancakes. Add to warm (not hot) milk as a nourishing drink. Take a spoonful as a daily wellness ritual. Perfect as a natural energy booster before workouts.",
    ingredients: "A2 Cow Milk Ghee, Raw Forest Honey (Apis cerana). No artificial sweeteners or additives.",
    delivery: "Free standard shipping on orders over $30. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days if product is unopened and sealed."
  },
  "gift-set": {
    id: "gift-set",
    name: "Suanaya Gift Set",
    tagline: "Share the golden goodness",
    description: "A beautifully packaged gift set featuring three of our most loved ghee varieties: Classic, Turmeric, and Herbal. Perfect for festivals, housewarming, or any special occasion.",
    price: 68,
    originalPrice: 78,
    image: "/images/products/ghee-gift-set.jpg",
    sizes: ["3x250ml"],
    details: "The Suanaya Gift Set includes three 250ml jars of our finest ghee: Classic Desi Ghee, Turmeric Ghee, and Herbal Ghee. Each jar is handcrafted using the traditional Bilona method. Presented in an eco-friendly gift box with a card explaining the Ayurvedic benefits of each variety.",
    howToUse: "Classic Ghee for cooking, Turmeric Ghee for golden milk and wellness, Herbal Ghee for daily immunity support. Gift card included with serving suggestions and Ayurvedic tips.",
    ingredients: "Classic: 100% A2 Cow Milk Ghee. Turmeric: A2 Ghee, Lakadong Turmeric, Black Pepper. Herbal: A2 Ghee, Tulsi, Ashwagandha, Brahmi.",
    delivery: "Free gift wrapping included. Free standard shipping on all gift sets. Express shipping available. All orders ship within 1-2 business days."
  }
}

const benefits = [
  { icon: Droplets, label: "A2 Cow Milk" },
  { icon: Heart, label: "Bilona Churned" },
  { icon: Shield, label: "ANSI Certified" },
  { icon: Star, label: "100% Pure" }
]

type AccordionSection = "details" | "howToUse" | "ingredients" | "delivery"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products[productId] || products["classic-ghee"]

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<AccordionSection | null>("details")
  const [isAdded, setIsAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  const toggleAccordion = (section: AccordionSection) => {
    setOpenAccordion(openAccordion === section ? null : section)
  }

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const accordionItems: { key: AccordionSection; title: string; content: string }[] = [
    { key: "details", title: "Details", content: product.details },
    { key: "howToUse", title: "How to Use", content: product.howToUse },
    { key: "ingredients", title: "Ingredients", content: product.ingredients },
    { key: "delivery", title: "Delivery & Returns", content: product.delivery }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground suanaya-transition mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Shop
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-card suanaya-shadow">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-8">
                <span className="text-sm tracking-[0.3em] uppercase text-primary mb-2 block">
                  Suanaya Ghee
                </span>
                <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground italic mb-4">
                  {product.tagline}
                </p>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(128 reviews)</span>
                </div>

                <p className="text-foreground/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl font-medium text-foreground">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>

              {/* Size */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">Size</label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full text-sm suanaya-transition suanaya-shadow ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground hover:bg-card/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <label className="text-sm font-medium text-foreground mb-3 block">Quantity</label>
                <div className="inline-flex items-center gap-4 bg-card rounded-full px-2 py-2 suanaya-shadow">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground suanaya-transition"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground suanaya-transition"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm tracking-wide suanaya-transition suanaya-shadow ${
                    isAdded
                      ? "bg-primary/80 text-primary-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide suanaya-transition hover:bg-foreground/5"
                >
                  Buy Now
                </button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.label}
                    className="flex flex-col items-center gap-2 p-4 suanaya-shadow bg-transparent shadow-none rounded-md"
                  >
                    <benefit.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs text-muted-foreground text-center">{benefit.label}</span>
                  </div>
                ))}
              </div>

              {/* Accordion */}
              <div className="border-t border-border/50">
                {accordionItems.map((item) => (
                  <div key={item.key} className="border-b border-border/50">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className="w-full flex items-center justify-between py-5 text-left"
                    >
                      <span className="font-medium text-foreground">{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground suanaya-transition ${
                          openAccordion === item.key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden suanaya-transition ${
                        openAccordion === item.key ? "max-h-96 pb-5" : "max-h-0"
                      }`}
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
