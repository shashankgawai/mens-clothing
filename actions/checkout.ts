"use server"

// In a real application, you would use a database to store orders.
// This is a simple in-memory simulation.
interface Order {
  id: string
  userId: string
  items: { id: number; name: string; price: number; quantity: number }[]
  shippingAddress: {
    fullName: string
    address1: string
    address2?: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  paymentMethod: string
  totalPrice: number
  status: "pending" | "completed" | "failed"
  createdAt: Date
}

const orders: Order[] = []
let nextOrderId = 1001

export async function submitShippingAddress(formData: FormData) {
  // Simulate saving address
  await new Promise((resolve) => setTimeout(resolve, 500))

  const address = {
    fullName: formData.get("fullName") as string,
    address1: formData.get("address1") as string,
    address2: formData.get("address2") as string,
    city: formData.get("city") as string,
    state: formData.get("state") as string,
    zipCode: formData.get("zipCode") as string,
    country: formData.get("country") as string,
  }

  if (
    !address.fullName ||
    !address.address1 ||
    !address.city ||
    !address.state ||
    !address.zipCode ||
    !address.country
  ) {
    return { success: false, message: "Please fill in all required address fields." }
  }

  console.log("Shipping address submitted:", address)
  return { success: true, message: "Address saved successfully!", address }
}

export async function processPayment(
  userId: string,
  cartItems: any[],
  shippingAddress: any,
  paymentMethod: string,
  totalPrice: number,
) {
  // Simulate payment processing
  await new Promise((resolve) => setTimeout(resolve, 1500))

  if (!userId || !cartItems || cartItems.length === 0 || !shippingAddress || !paymentMethod || totalPrice <= 0) {
    return { success: false, message: "Missing order details for payment." }
  }

  // Simulate payment success/failure
  const paymentSuccessful = Math.random() > 0.1 // 90% chance of success

  if (paymentSuccessful) {
    const newOrder: Order = {
      id: `ORD-${nextOrderId++}`,
      userId,
      items: cartItems.map((item) => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity })),
      shippingAddress,
      paymentMethod,
      totalPrice,
      status: "completed",
      createdAt: new Date(),
    }
    orders.push(newOrder)
    console.log("Payment processed and order placed:", newOrder)
    return { success: true, message: "Payment successful! Your order has been placed.", order: newOrder }
  } else {
    console.log("Payment failed for user:", userId)
    return { success: false, message: "Payment failed. Please try again or use a different method." }
  }
}

export async function getOrderDetails(orderId: string) {
  // Simulate fetching order details
  await new Promise((resolve) => setTimeout(resolve, 300))
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    return { success: true, order }
  } else {
    return { success: false, message: "Order not found." }
  }
}
