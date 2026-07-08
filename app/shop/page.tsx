import type { Metadata } from "next"
import { ShopCatalog } from "@/components/shop-catalog"

export const metadata: Metadata = {
  title: "Shop — ShopTrack",
  description: "Browse the full catalog of mock products.",
}

export default function ShopPage() {
  return <ShopCatalog />
}
