"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getOrderDetails } from "@/actions/checkout"

interface OrderDetails {
  id: string
  items: { name: string; quantity: number; price: number }[]
  totalPrice: number
  shippingAddress: { fullName: string; address1: string; city: string; state: string; zipCode: string }
  createdAt: string
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchOrder = async () => {
      if (orderId) {
        setLoading(true)
        setError(null)
        const result = await getOrderDetails(orderId)
        if (result.success && result.order) {
          setOrderDetails(result.order)
        } else {
          setError(result.message || "Failed to load order details.")
        }
        setLoading(false)
      } else {
        setError("No order ID provided.")
        setLoading(false)
      }
    }
    fetchOrder()
  }, [orderId])

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-8" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Order Placed Successfully!</h1>
          <p className="text-lg text-gray-700 mb-8">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>

          {loading ? (
            <p className="text-gray-600">Loading order details...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : orderDetails ? (
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 text-left mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Summary</h2>
              <p className="text-gray-700 mb-2">
                <strong>Order ID:</strong> {orderDetails.id}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Order Date:</strong> {new Date(orderDetails.createdAt).toLocaleDateString()}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Total:</strong> ${orderDetails.totalPrice.toFixed(2)}
              </p>

              <h3 className="text-xl font-bold text-gray-800 mb-2">Items:</h3>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                {orderDetails.items.map((item, index) => (
                  <li key={index}>
                    {item.name} (x{item.quantity}) - ${item.price.toFixed(2)} each
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-gray-800 mb-2">Shipping Address:</h3>
              <p className="text-gray-700">
                {orderDetails.shippingAddress.fullName}
                <br />
                {orderDetails.shippingAddress.address1}
                {orderDetails.shippingAddress.address2 && (
                  <>
                    <br />
                    {orderDetails.shippingAddress.address2}
                  </>
                )}
                <br />
                {orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state}{" "}
                {orderDetails.shippingAddress.zipCode}
              </p>
            </div>
          ) : null}

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/account/orders">View Order History</Link> {/* Placeholder for order history */}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
