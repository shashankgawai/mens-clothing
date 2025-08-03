import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { getProductById } from "@/lib/products"
import { notFound } from "next/navigation"
import AddToCartButton from "./add-to-cart-button" // Client component for interactivity

// This is a Server Component, it fetches data on the server
export default async function ProductDetailPage({ params }: { params: { productId: string } }) {
  const productId = Number.parseInt(params.productId)
  const product = await getProductById(productId)

  if (!product) {
    notFound() // Render 404 page if product not found
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            {/* Product Image */}
            <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                quality={100}
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
                <p className="text-gray-900 text-4xl font-bold mb-6">${product.price.toFixed(2)}</p>
                <p className="text-lg text-gray-700 mb-8">{product.description}</p>

                <h2 className="text-xl font-bold text-gray-800 mb-3">Product Details:</h2>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-8">
                  {product.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>

              {/* Add to Cart Section (Client Component) */}
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
