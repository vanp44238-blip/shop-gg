"use client"

import { useEffect } from "react"
import type { Product } from "@/lib/products"
import { trackViewItemList } from "@/lib/gtm"
import { ProductCard } from "@/components/product-card"

export function FeaturedProducts({ products }: { products: Product[] }) {
  useEffect(() => {
    trackViewItemList(products, "Featured Products")
  }, [products])

  return (
    <section id="featured-products" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance sm:text-3xl">Featured Products</h2>
          <p className="mt-2 text-muted-foreground">Hand-picked favorites from the catalog.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} listName="Featured Products" />
        ))}
      </div>
    </section>
  )
}
