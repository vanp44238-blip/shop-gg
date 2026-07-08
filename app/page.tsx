import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Tag } from "lucide-react"
import { products } from "@/lib/products"
import { FeaturedProducts } from "@/components/featured-products"

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <>
      <section id="hero" className="border-b border-border bg-muted/30">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Tag className="h-4 w-4" aria-hidden="true" /> Summer Sale — up to 30% off
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-balance sm:text-5xl">
              Gear that keeps up with your day
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
              Shop audio, wearables, and everyday essentials. A mock storefront built for practicing
              Google Tag Manager and GA4 event tracking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                id="hero-shop-now-btn"
                href="/shop"
                data-gtm="promo-shop-now"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Shop Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-medium transition-colors hover:bg-muted"
              >
                Browse Catalog
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-border">
            <Image
              src="/hero.png"
              alt="A selection of featured tech and lifestyle products"
              width={800}
              height={600}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <FeaturedProducts products={featured} />
    </>
  )
}
