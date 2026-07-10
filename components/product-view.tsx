'use client'

import Image from 'next/image'
import { Star, Zap, ShieldCheck, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { product } from '@/lib/product'

export function ProductView({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="grid min-h-0 flex-1 items-center gap-6 px-6 pb-6 md:grid-cols-2 md:px-10 lg:gap-12">
      <div className="relative flex h-full min-h-0 items-center justify-center">
        <div
          aria-hidden
          className="absolute h-64 w-64 rounded-full bg-primary/20 blur-3xl lg:h-80 lg:w-80"
        />
        <Image
          src={product.image || '/placeholder.svg'}
          alt={`${product.name} gaming laptop`}
          width={480}
          height={480}
          priority
          className="relative max-h-[62vh] w-auto object-contain drop-shadow-2xl [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]"
        />
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-0.5 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          {product.rating} · {product.reviews.toLocaleString()} reviews
        </div>

        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          {product.name}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>

        <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {product.specs.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-border bg-card/60 px-3 py-2 backdrop-blur"
            >
              <div className="text-xs text-muted-foreground">{s.label}</div>
              <div className="font-display text-sm font-semibold">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="font-display text-3xl font-bold">${product.price}</div>
          <Button size="lg" onClick={onBuy} className="group flex-1 gap-2 sm:flex-none">
            <Zap className="h-4 w-4 transition-transform group-hover:scale-110" />
            Buy Now
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-primary" /> Free 2-day shipping
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> 2-year warranty
          </span>
        </div>
      </div>
    </section>
  )
}
