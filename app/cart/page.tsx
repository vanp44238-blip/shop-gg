import type { Metadata } from "next"
import { CartView } from "@/components/cart-view"

export const metadata: Metadata = {
  title: "Cart — ShopTrack",
  description: "Review the items in your cart.",
}

export default function CartPage() {
  return <CartView />
}
