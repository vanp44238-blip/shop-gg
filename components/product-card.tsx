"use client"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/products"
import { trackSelectItem } from "@/lib/gtm"
import { AddToCartButton } from "@/components/add-to-cart-button"

export function ProductCard({ product, listName }: { product: Product; listName: string }) {
  return (
    <article
      className="product-card group flex flex-col overflow-hidden rounded-lg border border-border bg-card"
      data-product-id={product.id}
    >
      <Link
        href={`/product/${product.id}`}
        className="block overflow-hidden bg-muted"
        onClick={() => trackSelectItem(product, listName)}
      >
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={400}
          height={400}
          className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <span className="product-category text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.category}
        </span>
        <h3 className="product-title mt-1 font-semibold leading-snug">
          <Link href={`/product/${product.id}`} onClick={() => trackSelectItem(product, listName)}>
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="product-price text-lg font-bold">${product.price.toFixed(2)}</span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  )
}
