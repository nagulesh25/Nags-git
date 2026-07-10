'use client'

import { useState } from 'react'
import { Zap } from 'lucide-react'
import { LandingView } from '@/components/landing-view'
import { ProductView } from '@/components/product-view'
import { CheckoutView } from '@/components/checkout-view'

export type View = 'landing' | 'product' | 'checkout'

export function StoreShell() {
  const [view, setView] = useState<View>('landing')

  return (
    <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <header className="relative z-10 flex shrink-0 items-center justify-between px-6 py-4 md:px-10">
        <button
          onClick={() => setView('landing')}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-base">Alienware</span>
        </button>

        <nav className="flex items-center gap-1 rounded-full border border-border bg-card/60 p-1 backdrop-blur">
          {(['landing', 'product', 'checkout'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                view === v
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {v}
            </button>
          ))}
        </nav>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        {view === 'landing' && <LandingView onExplore={() => setView('product')} />}
        {view === 'product' && <ProductView onBuy={() => setView('checkout')} />}
        {view === 'checkout' && <CheckoutView onBack={() => setView('product')} />}
      </div>
    </main>
  )
}
