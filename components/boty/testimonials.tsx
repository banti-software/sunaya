"use client"

import { useEffect, useRef, useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Priya S.",
    location: "Mumbai",
    rating: 5,
    text: "The aroma of Suanaya ghee takes me back to my grandmother's kitchen. Pure, golden, and absolutely divine. My family refuses any other brand now.",
    product: "Classic Desi Ghee"
  },
  {
    id: 2,
    name: "Anita R.",
    location: "Bangalore",
    rating: 5,
    text: "I was skeptical about A2 ghee until I tried Suanaya. The difference in taste and texture is remarkable. My dal has never tasted better.",
    product: "A2 Gir Cow Ghee"
  },
  {
    id: 3,
    name: "Meera K.",
    location: "Delhi",
    rating: 5,
    text: "The turmeric ghee is a game-changer for my golden milk routine. So convenient and the quality is outstanding. ANSI certified gives me extra confidence.",
    product: "Turmeric Ghee"
  },
  {
    id: 4,
    name: "Deepa M.",
    location: "Jaipur",
    rating: 5,
    text: "As an Ayurvedic practitioner, I recommend Suanaya to all my clients. The bilona method truly makes a difference in both flavor and health benefits.",
    product: "Herbal Ghee"
  },
  {
    id: 5,
    name: "Sunita P.",
    location: "Pune",
    rating: 5,
    text: "Bought the gift set for Diwali and everyone loved it. The packaging is beautiful and the ghee quality is unmatched. Will definitely order again.",
    product: "Suanaya Gift Set"
  },
  {
    id: 6,
    name: "Kavita B.",
    location: "Chennai",
    rating: 5,
    text: "My kids love the honey ghee on their rotis. Knowing it is pure and without any additives gives me so much peace of mind as a mother.",
    product: "Honey Ghee"
  },
  {
    id: 7,
    name: "Rohini D.",
    location: "Ahmedabad",
    rating: 5,
    text: "The garlic ghee has become my secret ingredient. It elevates every dish. The slow-churned flavor is something you cannot get from store-bought ghee.",
    product: "Garlic Ghee"
  },
  {
    id: 8,
    name: "Lakshmi V.",
    location: "Hyderabad",
    rating: 5,
    text: "I have been using Suanaya for my daily pooja rituals. The purity is evident in the flame and aroma. This is what real ghee should be.",
    product: "Classic Desi Ghee"
  },
  {
    id: 9,
    name: "Nandini G.",
    location: "Kolkata",
    rating: 5,
    text: "Switched to Suanaya six months ago and my digestion has noticeably improved. The Ayurvedic approach to making ghee truly shows in the results.",
    product: "A2 Gir Cow Ghee"
  }
]

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="rounded-3xl p-6 bg-card mb-4 flex-shrink-0"
    style={{
      boxShadow: "rgba(184, 134, 11, 0.04) 0px 0px 0px 1px, rgba(59, 47, 30, 0.04) 0px 1px 1px -0.5px, rgba(59, 47, 30, 0.04) 0px 3px 3px -1.5px, rgba(59, 47, 30, 0.04) 0px 6px 6px -3px, rgba(184, 134, 11, 0.04) 0px 12px 12px -6px, rgba(184, 134, 11, 0.04) 0px 24px 24px -12px"
    }}
  >
    <p className="text-foreground/80 leading-relaxed mb-4 text-pretty font-medium text-xl font-serif tracking-wide">
      &ldquo;{testimonial.text}&rdquo;
    </p>

    <div className="flex items-start justify-between gap-2">
      <div>
        <p className="text-foreground text-sm font-bold">{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">{testimonial.location}</p>
      </div>
      <span className="text-xs tracking-wide text-primary/70 bg-primary/5 px-2 py-1 rounded-full whitespace-nowrap">
        {testimonial.product}
      </span>
    </div>
  </div>
)

export function Testimonials() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  
  const column1 = [testimonials[0], testimonials[3], testimonials[6]]
  const column2 = [testimonials[1], testimonials[4], testimonials[7]]
  const column3 = [testimonials[2], testimonials[5], testimonials[8]]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background overflow-hidden pb-24 pt-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            Kind Words
          </span>
          <h2 className={`font-serif text-4xl leading-tight text-foreground text-balance md:text-7xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            Loved by families
          </h2>
        </div>

        {/* Scrolling Testimonials */}
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
          
          {/* Mobile */}
          <div className="md:hidden h-[600px]">
            <div className="relative overflow-hidden h-full">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                  <TestimonialCard key={`mobile-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-4 h-[600px]">
            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column1, ...column1].map((testimonial, index) => (
                  <TestimonialCard key={`col1-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden">
              <div className="animate-scroll-up hover:animate-scroll-up-slow">
                {[...column2, ...column2].map((testimonial, index) => (
                  <TestimonialCard key={`col2-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column3, ...column3].map((testimonial, index) => (
                  <TestimonialCard key={`col3-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-down {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scroll-up {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-scroll-down { animation: scroll-down 30s linear infinite; }
        .animate-scroll-up { animation: scroll-up 30s linear infinite; }
        .animate-scroll-down-slow { animation: scroll-down 60s linear infinite; }
        .animate-scroll-up-slow { animation: scroll-up 60s linear infinite; }
      `}</style>
    </section>
  )
}
