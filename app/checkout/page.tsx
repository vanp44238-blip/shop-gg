import type { Metadata } from "next"
import { CheckoutForm } from "@/components/checkout-form"

export const metadata: Metadata = {
  title: "Checkout — ShopTrack",
  description: "Complete your mock order.",
}

export default function CheckoutPage() {
  return <CheckoutForm />
}
