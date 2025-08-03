import Link from "next/link"
import { Button } from "@/components/ui/button"
import ProductCard from "./product-card"
import { allProducts } from "@/lib/products" // Import from lib/products

export default function FeaturedProducts() {
  // Take the first 6 products for featured display
  const featuredProducts = allProducts.slice(0, 6)

  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
          {/* Changed xl:grid-cols-4 to xl:grid-cols-3 to ensure 3 columns max */}
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        <Button asChild size="lg" className="mt-16">
          <Link href="/shop">View All Products</Link>
        </Button>
      </div>
    </section>
  )
}
