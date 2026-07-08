"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CreditCard, Truck, Wallet, Banknote } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { trackAddShippingInfo, trackAddPaymentInfo, trackPurchase } from "@/lib/gtm"

const SHIPPING = 5.99
const TAX_RATE = 0.08

const paymentMethods = [
  { id: "credit_card", label: "Credit Card", icon: CreditCard },
  { id: "paypal", label: "PayPal", icon: Wallet },
  { id: "cash_on_delivery", label: "Cash on Delivery", icon: Banknote },
]

export function CheckoutForm() {
  const { items, subtotal, hydrated, clearCart } = useCart()
  const router = useRouter()
  const [payment, setPayment] = useState("credit_card")
  const [shippingTracked, setShippingTracked] = useState(false)
  const [ordered, setOrdered] = useState(false)

  // Redirect to shop if the cart is empty — but only after the cart has
  // hydrated from storage, and not while navigating to success post-order.
  useEffect(() => {
    if (hydrated && items.length === 0 && !ordered) router.replace("/shop")
  }, [hydrated, items.length, ordered, router])

  const tax = +(subtotal * TAX_RATE).toFixed(2)
  const total = +(subtotal + SHIPPING + tax).toFixed(2)

  function handleShippingBlur() {
    if (!shippingTracked && items.length > 0) {
      trackAddShippingInfo(items)
      setShippingTracked(true)
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (items.length === 0) return

    trackAddPaymentInfo(items, payment)

    const orderId = "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase()

    trackPurchase(items, orderId, { shipping: SHIPPING, tax })

    // Persist the order so the success page can display it after the cart clears.
    const order = {
      orderId,
      items,
      subtotal,
      shipping: SHIPPING,
      tax,
      total,
      paymentType: payment,
    }
    sessionStorage.setItem("last_order", JSON.stringify(order))

    setOrdered(true)
    clearCart()
    router.push("/success")
  }

  if (items.length === 0) return null

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

      <form id="checkout-form" name="checkout-form" onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Shipping info */}
          <fieldset className="rounded-lg border border-border bg-card p-6">
            <legend className="flex items-center gap-2 px-2 text-lg font-semibold">
              <Truck className="h-5 w-5 text-primary" aria-hidden="true" /> Shipping Information
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2" onBlur={handleShippingBlur}>
              <div className="sm:col-span-2">
                <label htmlFor="ship-name" className="mb-1 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="ship-name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="ship-email" className="mb-1 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="ship-email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="ship-phone" className="mb-1 block text-sm font-medium">
                  Phone
                </label>
                <input
                  id="ship-phone"
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="ship-address" className="mb-1 block text-sm font-medium">
                  Address
                </label>
                <input
                  id="ship-address"
                  name="address"
                  type="text"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </fieldset>

          {/* Payment method */}
          <fieldset className="rounded-lg border border-border bg-card p-6">
            <legend className="flex items-center gap-2 px-2 text-lg font-semibold">
              <CreditCard className="h-5 w-5 text-primary" aria-hidden="true" /> Payment Method
            </legend>
            <div id="payment-methods" className="mt-4 space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <label
                    key={method.id}
                    className="payment-option flex cursor-pointer items-center gap-3 rounded-md border border-border p-3 transition-colors hover:bg-muted has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={payment === method.id}
                      onChange={() => setPayment(method.id)}
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                    <Icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    <span className="text-sm font-medium">{method.label}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((line) => (
              <li key={line.id} className="flex justify-between text-sm">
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
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>${SHIPPING.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Tax</dt>
              <dd>${tax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>
          <button
            id="place-order-btn"
            type="submit"
            data-gtm="place-order"
            className="mt-6 w-full rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Place Order
          </button>
          <Link
            href="/cart"
            className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground"
          >
            Back to cart
          </Link>
        </aside>
      </form>
    </div>
  )
}
