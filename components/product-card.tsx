"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/context/cart-context"

interface ProductCardProps {
  id: number
  image: string
  name: string
  price: number
}

export default function ProductCard({ id, image, name, price }: ProductCardProps) {
  const { addToCart } = useCart()
  const handleAddToCart = () => {
    addToCart({ id, name, price, image })
    alert(`${name} has been added to your cart!`)
  }
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
      <div className="relative w-full h-60 overflow-hidden">
        <Image
          src={image || "/ClassicDenimJacket.jpg"} // Fallback to a specific image if 'image' prop is missing
          alt={name}
          layout="fill"
          objectFit="contain" // Confirmed: No backslash here
          className="transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-900 text-2xl font-bold mb-5">₹{price.toFixed(2)}</p>
        <div className="flex flex-col gap-2">
          <Button asChild className="w-full py-3 text-base font-semibold">
            <Link href={`/product/${id}`}>
              <span>View Details</span>
            </Link>
          </Button>
          <Button
            onClick={handleAddToCart}
            variant="outline"
            className="w-full py-3 text-base font-semibold flex items-center gap-2 bg-transparent"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
