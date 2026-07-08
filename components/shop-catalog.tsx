"use client"

import { useEffect, useMemo, useState } from "react"
import { Search } from "lucide-react"
import { products, categories } from "@/lib/products"
import { trackViewItemList, pushToDataLayer } from "@/lib/gtm"
import { ProductCard } from "@/components/product-card"
import { cn } from "@/lib/utils"

export function ShopCatalog() {
  const [category, setCategory] = useState("All")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  useEffect(() => {
    trackViewItemList(filtered, `Shop — ${category}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  function handleCategory(next: string) {
    setCategory(next)
    pushToDataLayer({ event: "filter_products", filter_type: "category", filter_value: next })
  }

  return (
    <section id="shop-catalog" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Shop</h1>
        <p className="mt-2 text-muted-foreground">Browse the full catalog of mock products.</p>
      </div>

      <div className="mb-8 flex flex-col gap-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            name="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-md border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div id="category-filters" className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategory(cat)}
              data-category={cat}
              className={cn(
                "category-filter-btn rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:bg-muted",
              )}
              aria-pressed={category === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p id="no-results" className="py-16 text-center text-muted-foreground">
          No products match your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} listName={`Shop — ${category}`} />
          ))}
        </div>
      )}
    </section>
  )
}
