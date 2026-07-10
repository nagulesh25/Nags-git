'use client'

import { useState } from 'react'
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { product } from '@/lib/product'

function formatCard(v: string) {
  return v
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

export function CheckoutView({ onBack }: { onBack: () => void }) {
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [done, setDone] = useState(false)

  const tax = Math.round(product.price * 0.08)
  const total = product.price + tax

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setDone(true)
  }

  return (
    <section className="mx-auto grid min-h-0 w-full max-w-5xl flex-1 items-center gap-6 px-6 pb-6 md:grid-cols-[1.4fr_1fr] md:px-10 lg:gap-10">
      {/* Payment form */}
      <div className="flex flex-col justify-center">
        <button
          onClick={onBack}
          className="mb-3 flex w-fit items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to product
        </button>

        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          Checkout
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Complete your purchase of the {product.name}.
        </p>

        {done ? (
          <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-primary/40 bg-primary/10 p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-5 w-5" strokeWidth={3} />
            </span>
            <div>
              <div className="font-display text-lg font-semibold">Order confirmed</div>
              <p className="text-sm text-muted-foreground">
                A receipt for ${total} was sent to your email. Your {product.name} ships
                tomorrow.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
            <Field label="Email">
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="input-base"
              />
            </Field>
            <Field label="Cardholder name">
              <input required placeholder="Alex Rivera" className="input-base" />
            </Field>
            <Field label="Card number">
              <div className="relative">
                <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  required
                  inputMode="numeric"
                  value={card}
                  onChange={(e) => setCard(formatCard(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  className="input-base pl-9"
                />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Expiry">
                <input
                  required
                  inputMode="numeric"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  className="input-base"
                />
              </Field>
              <Field label="CVC">
                <input
                  required
                  inputMode="numeric"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="123"
                  className="input-base"
                />
              </Field>
            </div>
            <Button type="submit" size="lg" className="mt-1 w-full gap-2">
              <Lock className="h-4 w-4" />
              Pay ${total}
            </Button>
          </form>
        )}
      </div>

      {/* Order summary */}
      <div className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image || '/placeholder.svg'}
              alt={product.name}
              className="h-14 w-14 object-contain"
            />
          </div>
          <div>
            <div className="font-display text-sm font-semibold">{product.name}</div>
            <div className="text-xs text-muted-foreground">{product.tagline}</div>
          </div>
        </div>

        <div className="mt-5 space-y-2 text-sm">
          <Row label="Subtotal" value={`$${product.price}`} />
          <Row label="Shipping" value="Free" />
          <Row label="Tax" value={`$${tax}`} />
          <div className="my-2 h-px bg-border" />
          <Row label="Total" value={`$${total}`} bold />
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" /> Payments are encrypted and secure.
        </p>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? 'font-semibold' : 'text-muted-foreground'}>{label}</span>
      <span className={bold ? 'font-display text-base font-bold' : 'font-medium'}>
        {value}
      </span>
    </div>
  )
}
