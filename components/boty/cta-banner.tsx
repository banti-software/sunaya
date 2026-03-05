"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Shield, Droplets, Sun } from "lucide-react"

export function CTABanner() {
  const [isVisible, setIsVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (bannerRef.current) {
      observer.observe(bannerRef.current)
    }

    return () => {
      if (bannerRef.current) {
        observer.unobserve(bannerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div 
          ref={bannerRef}
          className={`rounded-3xl p-12 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[400px] transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <Image
            src="/images/ayurvedic-ingredients.jpg"
            alt="Ayurvedic ingredients and herbs"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#3B2F1E]/70" />
          
          <div className="relative z-10 text-left max-w-2xl">
            <h3 className="text-4xl md:text-5xl text-[#FBF7F0] mb-4 lg:text-5xl font-serif">
              Pure Ayurvedic
            </h3>
            <h3 className="text-3xl md:text-4xl lg:text-5xl text-[#C9A96E] mb-8 font-serif">
              Golden Goodness
            </h3>
            
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3 text-[#E8D5B7]">
                <Shield className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                <span className="text-base">ANSI Certified Quality</span>
              </div>
              <div className="flex items-center gap-3 text-[#E8D5B7]">
                <Droplets className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                <span className="text-base">From A2 Desi Cow Milk</span>
              </div>
              <div className="flex items-center gap-3 text-[#E8D5B7]">
                <Sun className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                <span className="text-base">Traditional Bilona Method</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
