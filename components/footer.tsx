"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Store, Check } from "lucide-react"
import { pushToDataLayer } from "@/lib/gtm"

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email) return
    pushToDataLayer({
      event: "newsletter_signup",
      form_id: "newsletter-form",
      form_location: "footer",
    })
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer id="site-footer" className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Store className="h-5 w-5" aria-hidden="true" />
            </span>
            ShopTrack
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A mock storefront built for practicing Google Tag Manager and GA4 event tracking. No
            real orders are placed.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Subscribe to our newsletter</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Get practice tips and mock promotions in your inbox.
          </p>
          <form
            id="newsletter-form"
            name="newsletter-form"
            onSubmit={handleSubmit}
            className="newsletter-form mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              id="newsletter-submit-btn"
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {subscribed ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" /> Subscribed
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
          {subscribed && (
            <p id="newsletter-success" className="mt-2 text-sm text-primary">
              Thanks for subscribing! (mock)
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-border py-4">
        <p className="mx-auto max-w-6xl px-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} ShopTrack Sandbox. For tracking practice only.
        </p>
      </div>
    </footer>
  )
}
