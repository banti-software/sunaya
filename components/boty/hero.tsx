"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F5EDE0]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ghee-hero.jpg"
          alt="Pure golden ghee"
          fill
          className="object-cover"
          priority
        />
        {/* Golden overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B2F1E]/70 via-[#3B2F1E]/40 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-full lg:max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <span className="text-sm uppercase mb-6 block text-[#E8D5B7] animate-blur-in opacity-0 tracking-[0.3em]" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              Pure | Purposeful | Perfectly Golden
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 text-balance text-[#FBF7F0]">
              <span className="block animate-blur-in opacity-0 font-semibold" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>Crafted with care.</span>
              <span className="block animate-blur-in opacity-0 font-semibold xl:text-8xl text-6xl" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>Shared with love.</span>
            </h2>
            <p className="text-lg leading-relaxed mb-10 max-w-md mx-auto lg:mx-0 text-[#E8D5B7] animate-blur-in opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
              A touch of light, purity, and mindful joy. Suanaya Ghee brings the ancient wisdom of Ayurveda to your kitchen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-blur-in opacity-0" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide suanaya-transition hover:bg-primary/90 suanaya-shadow"
              >
                Shop Our Ghee
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 suanaya-transition" />
              </Link>
              <Link
                href="/"
                className="group inline-flex items-center justify-center gap-3 bg-transparent border border-[#E8D5B7]/40 text-[#E8D5B7] px-8 py-4 rounded-full text-sm tracking-wide suanaya-transition hover:bg-[#E8D5B7]/10"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#E8D5B7]">
        <span className="text-xs tracking-widest uppercase font-bold">Scroll</span>
        <div className="w-px h-12 bg-[#E8D5B7]/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#E8D5B7]/60 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
