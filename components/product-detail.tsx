"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, Star } from "lucide-react"
import type { Product } from "@/lib/products"
import { trackViewItem } from "@/lib/gtm"
import { AddToCartButton } from "@/components/add-to-cart-button"

export function ProductDetail({ product }: { product: Product }) {
  useEffect(() => {
    trackViewItem(product)
  }, [product])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/shop"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back to Shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-border bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={700}
            height={700}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <div id="product-detail" data-product-id={product.id} className="flex flex-col">
          <span className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-balance">{product.name}</h1>

          <div className="mt-3 flex items-center gap-1 text-primary" aria-label="Rated 4.5 out of 5">
            {[0, 1, 2, 3].map((i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
            <Star className="h-4 w-4" aria-hidden="true" />
            <span className="ml-2 text-sm text-muted-foreground">4.5 (128 reviews)</span>
          </div>

          <p className="mt-4 text-3xl font-bold" data-price={product.price}>
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCartButton
              product={product}
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>

          <ul className="mt-8 space-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
            <li>Free shipping on orders over $50 (mock)</li>
            <li>30-day return policy (mock)</li>
            <li>1-year limited warranty (mock)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
