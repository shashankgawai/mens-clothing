import { Award, Shirt, Truck } from "lucide-react"

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center p-8 bg-white rounded-xl border border-gray-200 shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
            <Award className="h-14 w-14 text-gray-700 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Premium Quality</h3>
            <p className="text-gray-600 text-lg">
              We source only the finest materials to ensure durability and comfort in every garment.
            </p>
          </div>
          <div className="flex flex-col items-center p-8 bg-white rounded-xl border border-gray-200 shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
            <Shirt className="h-14 w-14 text-gray-700 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Modern Designs</h3>
            <p className="text-gray-600 text-lg">
              Stay ahead of trends with our curated collection of contemporary and timeless styles.
            </p>
          </div>
          <div className="flex flex-col items-center p-8 bg-white rounded-xl border border-gray-200 shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
            <Truck className="h-14 w-14 text-gray-700 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Fast & Reliable Shipping</h3>
            <p className="text-gray-600 text-lg">
              Get your favorite pieces delivered quickly and safely right to your doorstep.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
