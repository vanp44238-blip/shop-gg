"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { Product } from "@/lib/products"
import { trackAddToCart, trackRemoveFromCart, type CartLine } from "@/lib/gtm"

const CART_KEY = "sandbox_cart"

type CartContextValue = {
  items: CartLine[]
  itemCount: number
  subtotal: number
  hydrated: boolean
  addItem: (product: Product, quantity?: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([])
  const [hydrated, setHydrated] = useState(false)

  // Load cart from sessionStorage on mount so it survives navigation.
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(CART_KEY)
      if (stored) setItems(JSON.parse(stored))
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    sessionStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items, hydrated])

  function addItem(product: Product, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find((l) => l.id === product.id)
      if (existing) {
        return prev.map((l) => (l.id === product.id ? { ...l, quantity: l.quantity + quantity } : l))
      }
      return [...prev, { ...product, quantity }]
    })
    trackAddToCart(product, quantity)
  }

  function removeItem(id: string) {
    setItems((prev) => {
      const line = prev.find((l) => l.id === id)
      if (line) trackRemoveFromCart(line)
      return prev.filter((l) => l.id !== id)
    })
  }

  function clearCart() {
    setItems([])
  }

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, l) => sum + l.quantity, 0)
    const subtotal = items.reduce((sum, l) => sum + l.price * l.quantity, 0)
    return { items, itemCount, subtotal, hydrated, addItem, removeItem, clearCart }
  }, [items, hydrated])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
