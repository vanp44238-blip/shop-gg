import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getProductById, products } from "@/lib/products"
import { ProductDetail } from "@/components/product-detail"

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProductById(id)
  if (!product) return { title: "Product not found — ShopTrack" }
  return {
    title: `${product.name} — ShopTrack`,
    description: product.description,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
