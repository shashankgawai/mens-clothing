"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAuth } from "@/context/auth-context"
import { useCart } from "@/context/cart-context"
import { useRouter } from "next/navigation"
import { useState, useEffect, useActionState } from "react"
import { submitShippingAddress, processPayment } from "@/actions/checkout"
import { CheckCircle, Loader2 } from "lucide-react"

interface Address {
  fullName: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
}

export default function CheckoutPage() {
  const { user } = useAuth()
  const { cartItems, getTotalPrice, clearCart } = useCart()
  const router = useRouter()

  const [step, setStep] = useState(1) // 1: Address, 2: Payment, 3: Confirmation
  const [shippingAddress, setShippingAddress] = useState<Address | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [orderId, setOrderId] = useState<string | null>(null)

  const [addressState, addressAction, isAddressPending] = useActionState(submitShippingAddress, null)
  const [paymentState, paymentAction, isPaymentPending] = useActionState(async (prevState: any, formData: FormData) => {
    if (!user || !shippingAddress) {
      return { success: false, message: "User or shipping address missing." }
    }
    const result = await processPayment(user.id, cartItems, shippingAddress, paymentMethod, getTotalPrice())
    if (result.success && result.order) {
      setOrderId(result.order.id)
      clearCart() // Clear cart on successful order
    }
    return result
  }, null)

  useEffect(() => {
    if (!user) {
      router.push("/signin?redirect=/checkout") // Redirect to sign-in if not logged in
    } else if (cartItems.length === 0 && step < 3) {
      router.push("/cart") // Redirect to cart if empty, unless already on confirmation
    }
  }, [user, cartItems, router, step])

  useEffect(() => {
    if (addressState?.success && addressState.address) {
      setShippingAddress(addressState.address)
      setStep(2) // Move to payment step
    }
  }, [addressState])

  useEffect(() => {
    if (paymentState?.success && paymentState.order) {
      setStep(3) // Move to confirmation step
      router.push(`/order-success?orderId=${paymentState.order.id}`)
    }
  }, [paymentState, router])

  const handleAddressSubmit = (formData: FormData) => {
    addressAction(formData)
  }

  const handlePaymentSubmit = (formData: FormData) => {
    paymentAction(formData)
  }

  if (!user || (cartItems.length === 0 && step < 3)) {
    return null // Or a loading spinner/message
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-12 px-4 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-12">Checkout</h1>

          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? "text-blue-600" : "text-gray-400"}`}>
                <CheckCircle className={`h-5 w-5 ${step > 1 ? "text-green-500" : ""}`} />
                <span className="font-medium">1. Shipping Address</span>
              </div>
              <div className={`h-0.5 w-12 ${step >= 2 ? "bg-blue-600" : "bg-gray-300"}`} />
              <div className={`flex items-center gap-2 ${step >= 2 ? "text-blue-600" : "text-gray-400"}`}>
                <CheckCircle className={`h-5 w-5 ${step > 2 ? "text-green-500" : ""}`} />
                <span className="font-medium">2. Payment</span>
              </div>
              <div className={`h-0.5 w-12 ${step >= 3 ? "bg-blue-600" : "bg-gray-300"}`} />
              <div className={`flex items-center gap-2 ${step >= 3 ? "text-blue-600" : "text-gray-400"}`}>
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">3. Confirmation</span>
              </div>
            </div>
          </div>

          {step === 1 && (
            <Card className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <form action={handleAddressSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" type="text" placeholder="John Doe" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address1">Address Line 1</Label>
                    <Input id="address1" name="address1" type="text" placeholder="123 Main St" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address2">Address Line 2 (Optional)</Label>
                    <Input id="address2" name="address2" type="text" placeholder="Apt, Suite, etc." />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" type="text" placeholder="New York" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="state">State / Province</Label>
                    <Input id="state" name="state" type="text" placeholder="NY" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="zipCode">Zip / Postal Code</Label>
                    <Input id="zipCode" name="zipCode" type="text" placeholder="10001" required />
                  </div>
                  <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" name="country" type="text" placeholder="United States" required />
                  </div>
                  <div className="md:col-span-2">
                    <Button type="submit" className="w-full py-3 text-lg" disabled={isAddressPending}>
                      {isAddressPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving Address...
                        </>
                      ) : (
                        "Continue to Payment"
                      )}
                    </Button>
                    {addressState?.message && (
                      <p
                        className={`mt-4 text-center text-sm ${addressState.success ? "text-green-600" : "text-red-600"}`}
                      >
                        {addressState.message}
                      </p>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <form action={handlePaymentSubmit} className="grid gap-6">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="credit-card" id="credit-card" />
                      <Label htmlFor="credit-card">Credit Card</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Label htmlFor="paypal">PayPal</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                      <Label htmlFor="bank-transfer">Bank Transfer</Label>
                    </div>
                  </RadioGroup>

                  <div className="border-t pt-4 mt-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
                    <div className="flex justify-between text-lg font-medium text-gray-800">
                      <span>Items ({cartItems.length})</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-medium text-gray-800">
                      <span>Shipping</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between text-2xl font-bold text-gray-900 border-t pt-4 mt-4">
                      <span>Total</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-3 text-lg" disabled={isPaymentPending}>
                    {isPaymentPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing Payment...
                      </>
                    ) : (
                      "Place Order"
                    )}
                  </Button>
                  {paymentState?.message && (
                    <p
                      className={`mt-4 text-center text-sm ${paymentState.success ? "text-green-600" : "text-red-600"}`}
                    >
                      {paymentState.message}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
