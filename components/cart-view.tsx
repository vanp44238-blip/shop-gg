"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { trackViewCart, trackBeginCheckout } from "@/lib/gtm"

const SHIPPING = 5.99

export function CartView() {
  const { items, subtotal, removeItem } = useCart()
  const router = useRouter()

  useEffect(() => {
    if (items.length > 0) trackViewCart(items)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleCheckout() {
    trackBeginCheckout(items)
    router.push("/checkout")
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Add some products to get started.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  const total = subtotal + SHIPPING

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">Your Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <ul id="cart-items" className="lg:col-span-2 space-y-4">
          {items.map((line) => (
            <li
              key={line.id}
              className="cart-item flex gap-4 rounded-lg border border-border bg-card p-4"
              data-product-id={line.id}
            >
              <Image
                src={line.image || "/placeholder.svg"}
                alt={line.name}
                width={96}
                height={96}
                className="h-24 w-24 rounded-md object-cover"
              />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={`/product/${line.id}`} className="font-semibold hover:underline">
                      {line.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{line.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(line.id)}
                    data-gtm="remove-from-cart"
                    data-product-id={line.id}
                    data-product-name={line.name}
                    className="remove-from-cart-btn inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-destructive transition-colors hover:bg-destructive/10"
                    aria-label={`Remove ${line.name} from cart`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between pt-3">
                  <span className="text-sm text-muted-foreground">
                    Qty {line.quantity} × ${line.price.toFixed(2)}
                  </span>
                  <span className="font-semibold">${(line.price * line.quantity).toFixed(2)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside id="cart-summary" className="h-fit rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd id="cart-subtotal">${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>${SHIPPING.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd id="cart-total">${total.toFixed(2)}</dd>
            </div>
          </dl>
          <button
            id="checkout-btn"
            type="button"
            onClick={handleCheckout}
            data-gtm="begin-checkout"
            className="mt-6 w-full rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Proceed to Checkout
          </button>
          <Link
            href="/shop"
            className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
