import type { Metadata } from "next"
import { SuccessView } from "@/components/success-view"

export const metadata: Metadata = {
  title: "Order Confirmed — ShopTrack",
  description: "Thank you for your order.",
}

export default function SuccessPage() {
  return <SuccessView />
}
