"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart, Store } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
]

export function Navbar() {
  const pathname = usePathname()
  const { itemCount } = useCart()

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur"
    >
      <nav
        id="main-nav"
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
      >
        <Link href="/" id="nav-logo" className="flex items-center gap-2 font-semibold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Store className="h-5 w-5" aria-hidden="true" />
          </span>
          ShopTrack
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                  active ? "text-primary" : "text-foreground",
                )}
              >
                {link.label}
              </Link>
            )
          })}

          <Link
            href="/cart"
            id="nav-cart-link"
            className="relative ml-1 flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-muted"
            aria-label={`Cart with ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            {itemCount > 0 && (
              <span
                id="cart-count-badge"
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground"
              >
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  )
}
