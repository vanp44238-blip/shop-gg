"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import type { CartLine } from "@/lib/gtm"

type Order = {
  orderId: string
  items: CartLine[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  paymentType: string
}

export function SuccessView() {
  const [order, setOrder] = useState<Order | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("last_order")
      if (stored) setOrder(JSON.parse(stored))
    } catch {
      // ignore
    }
    setLoaded(true)
  }, [])

  if (loaded && !order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">No recent order found</h1>
        <p className="mt-2 text-muted-foreground">Place an order to see your confirmation here.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Go to Shop
        </Link>
      </div>
    )
  }

  if (!order) return null

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
        </div>
        <h1 id="order-success-heading" className="mt-6 text-3xl font-bold text-balance">
          Thank you for your order!
        </h1>
        <p className="mt-2 text-muted-foreground">
          A confirmation has been sent to your email. (This is a mock order.)
        </p>
      </div>

      <div id="order-details" className="mt-10 rounded-lg border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <p className="text-sm text-muted-foreground">Order ID</p>
            <p id="order-id" className="font-semibold">
              {order.orderId}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p id="order-total" className="text-xl font-bold">
              ${order.total.toFixed(2)}
            </p>
          </div>
        </div>

        <ul id="order-items" className="mt-4 space-y-3">
          {order.items.map((line) => (
            <li key={line.id} className="flex justify-between text-sm" data-product-id={line.id}>
              <span className="text-muted-foreground">
                {line.name} × {line.quantity}
              </span>
              <span>${(line.price * line.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd>${order.subtotal.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd>${order.shipping.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Tax</dt>
            <dd>${order.tax.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
            <dt>Total</dt>
            <dd>${order.total.toFixed(2)}</dd>
          </div>
        </dl>

        <p className="mt-4 text-sm text-muted-foreground">
          Payment method: <span className="font-medium text-foreground">{order.paymentType}</span>
        </p>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/shop"
          className="inline-flex rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
