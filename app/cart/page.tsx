"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useCart } from "@/context/cart-context"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart()
  const { user } = useAuth()
  const router = useRouter()

  const handleCheckout = () => {
    if (!user) {
      alert("Please sign in to proceed to checkout.")
      router.push("/signin")
    } else if (cartItems.length === 0) {
      alert("Your cart is empty. Please add items before checking out.")
    } else {
      router.push("/checkout")
    }
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-12 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-12">Your Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
              <ShoppingCart className="h-24 w-24 text-gray-400 mb-6" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
              <p className="text-lg text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
              <Button asChild size="lg">
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Items in your cart</h2>
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} layout="fill" objectFit="cover" />
                      </div>
                      <div className="flex-1 grid gap-1">
                        <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                        <p className="text-gray-600">₹{item.price.toFixed(2)}</p> {/* Changed to ₹ */}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-medium text-lg w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                        <Trash2 className="h-5 w-5 text-red-500" />
                        <span className="sr-only">Remove item</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1 bg-white rounded-xl shadow-lg border border-gray-200 p-6 h-fit sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-lg font-medium text-gray-800">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>₹{getTotalPrice().toFixed(2)}</span> {/* Changed to ₹ */}
                  </div>
                  <div className="flex justify-between text-lg font-medium text-gray-800">
                    <span>Shipping</span>
                    <span>₹0.00</span> {/* For simplicity, assuming free shipping */}
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-900 border-t pt-4 mt-4">
                    <span>Order Total</span>
                    <span>₹{getTotalPrice().toFixed(2)}</span> {/* Changed to ₹ */}
                  </div>
                </div>
                <Button onClick={handleCheckout} className="w-full mt-8 py-3 text-lg">
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
