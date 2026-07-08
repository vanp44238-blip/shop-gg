"use client"

import { useState } from "react"
import { Check, ShoppingCart } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/components/cart-provider"
import { cn } from "@/lib/utils"

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  size = "default",
}: {
  product: Product
  quantity?: number
  className?: string
  size?: "default" | "lg"
}) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleClick() {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      // data-attributes for easy GTM click tracking / scraping
      data-gtm="add-to-cart"
      data-product-id={product.id}
      data-product-name={product.name}
      data-price={product.price}
      data-category={product.category}
      className={cn(
        "add-to-cart-btn inline-flex items-center justify-center gap-2 rounded-md bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70",
        size === "lg" ? "px-6 py-3 text-base" : "px-4 py-2 text-sm",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" /> Added
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" aria-hidden="true" /> Add to Cart
        </>
      )}
    </button>
  )
}
