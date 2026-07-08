import type { Product } from "./products"

// Replace with your real container ID in production.
export const GTM_ID = "GTM-XXXXXXX"

type DataLayerObject = Record<string, unknown>

declare global {
  interface Window {
    dataLayer?: DataLayerObject[]
  }
}

/**
 * Push an arbitrary event onto the GTM dataLayer.
 * All ecommerce events clear the previous `ecommerce` object first,
 * which is the pattern GA4 / GTM recommends.
 */
export function pushToDataLayer(data: DataLayerObject) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(data)
  // Helpful while practicing: watch events land in the console.
  console.log("[v0] dataLayer push:", data)
}

export type CartLine = Product & { quantity: number }

function toItem(product: Product, quantity = 1) {
  return {
    item_id: product.id,
    item_name: product.name,
    item_category: product.category,
    price: product.price,
    quantity,
  }
}

export function trackViewItemList(items: Product[], listName: string) {
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "view_item_list",
    ecommerce: {
      item_list_name: listName,
      items: items.map((p) => toItem(p)),
    },
  })
}

export function trackSelectItem(product: Product, listName: string) {
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "select_item",
    ecommerce: {
      item_list_name: listName,
      items: [toItem(product)],
    },
  })
}

export function trackViewItem(product: Product) {
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "view_item",
    ecommerce: {
      currency: "USD",
      value: product.price,
      items: [toItem(product)],
    },
  })
}

export function trackAddToCart(product: Product, quantity = 1) {
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "add_to_cart",
    ecommerce: {
      currency: "USD",
      value: product.price * quantity,
      items: [toItem(product, quantity)],
    },
  })
}

export function trackRemoveFromCart(line: CartLine) {
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "remove_from_cart",
    ecommerce: {
      currency: "USD",
      value: line.price * line.quantity,
      items: [toItem(line, line.quantity)],
    },
  })
}

export function trackViewCart(lines: CartLine[]) {
  const value = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "view_cart",
    ecommerce: {
      currency: "USD",
      value,
      items: lines.map((l) => toItem(l, l.quantity)),
    },
  })
}

export function trackBeginCheckout(lines: CartLine[]) {
  const value = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "begin_checkout",
    ecommerce: {
      currency: "USD",
      value,
      items: lines.map((l) => toItem(l, l.quantity)),
    },
  })
}

export function trackAddShippingInfo(lines: CartLine[]) {
  const value = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "add_shipping_info",
    ecommerce: {
      currency: "USD",
      value,
      shipping_tier: "Standard",
      items: lines.map((l) => toItem(l, l.quantity)),
    },
  })
}

export function trackAddPaymentInfo(lines: CartLine[], paymentType: string) {
  const value = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "add_payment_info",
    ecommerce: {
      currency: "USD",
      value,
      payment_type: paymentType,
      items: lines.map((l) => toItem(l, l.quantity)),
    },
  })
}

export function trackPurchase(
  lines: CartLine[],
  transactionId: string,
  opts: { shipping: number; tax: number },
) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  pushToDataLayer({ ecommerce: null })
  pushToDataLayer({
    event: "purchase",
    ecommerce: {
      transaction_id: transactionId,
      currency: "USD",
      value: subtotal + opts.shipping + opts.tax,
      tax: opts.tax,
      shipping: opts.shipping,
      items: lines.map((l) => toItem(l, l.quantity)),
    },
  })
}
