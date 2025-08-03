"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Minus, ShoppingCart } from "lucide-react"
import { useCart } from "@/context/cart-context"

interface Product {
  id: number
  name: string
  price: number
  image: string
}

export default function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product, quantity)
    alert(`${quantity} x ${product.name} added to cart!`) // Simple alert for demonstration
  }

  return (
    <div className="flex items-center gap-4 mt-auto pt-8 border-t border-gray-200">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
          <Minus className="h-4 w-4" />
        </Button>
        <span className="font-medium text-xl w-8 text-center">{quantity}</span>
        <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Button onClick={handleAddToCart} className="flex-1 py-3 text-lg flex items-center gap-2">
        <ShoppingCart className="h-5 w-5" />
        Add to Cart
      </Button>
    </div>
  )
}
