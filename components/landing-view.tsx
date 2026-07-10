'use client'

import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { product } from '@/lib/product'

export function LandingView({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="grid min-h-0 flex-1 items-center gap-6 px-6 pb-6 md:grid-cols-2 md:px-10 lg:gap-10">
      <div className="flex flex-col justify-center">
        <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          New — RTX 5080 Edition
        </span>

        <h1 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
          Play limitless.
          <br />
          <span className="text-primary">Zero compromise.</span>
        </h1>

        <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          {product.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={onExplore} className="group gap-2">
            Explore {product.name}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <span className="text-sm text-muted-foreground">
            From <span className="font-semibold text-foreground">${product.price}</span>
          </span>
        </div>

        <div className="mt-8 flex gap-8">
          {[
            { k: '240Hz', v: 'QHD+ display' },
            { k: 'RTX 5080', v: 'NVIDIA graphics' },
            { k: '4.8★', v: `${product.reviews.toLocaleString()} reviews` },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-xl font-bold">{s.k}</div>
              <div className="text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative hidden h-full items-center justify-center md:flex">
        <div
          aria-hidden
          className="absolute h-72 w-72 rounded-full bg-primary/20 blur-3xl lg:h-96 lg:w-96"
        />
        <Image
          src={product.image || '/placeholder.svg'}
          alt={`${product.name} gaming laptop`}
          width={520}
          height={520}
          priority
          className="relative max-h-[70vh] w-auto object-contain drop-shadow-2xl [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]"
        />
      </div>
    </section>
  )
}
