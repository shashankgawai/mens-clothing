import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">About PRISHA</h1>
          <p className="text-lg text-gray-700 mb-8">
            At PRISHA, we believe that true style is a reflection of confidence and individuality. Founded
            with a passion for modern menswear, our mission is to provide discerning gentlemen with high-quality,
            fashion-forward apparel that stands the test of time.
          </p>
          <Image
            src="/images/menlogo-removebg-preview.png"
            alt="Our Team"
            width={800}
            height={400}
            className="rounded-lg shadow-lg mb-8 mx-auto"
          />
          <p className="text-lg text-gray-700 mb-8">
            We meticulously source the finest fabrics and partner with skilled artisans to create garments that offer
            unparalleled comfort, durability, and style. From classic essentials to contemporary statement pieces, every
            item in our collection is designed to elevate your wardrobe and empower you to express your unique
            personality.
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Values</h2>
          <ul className="list-disc list-inside text-left text-lg text-gray-700 space-y-2">
            <li>**Quality Craftsmanship:** We are committed to excellence in every stitch and seam.</li>
            <li>**Timeless Style:** Creating pieces that transcend fleeting trends.</li>
            <li>**Customer Satisfaction:** Your experience is our top priority.</li>
            <li>**Ethical Sourcing:** Ensuring responsible practices throughout our supply chain.</li>
          </ul>
          <p className="text-lg text-gray-700 mt-8">
            Join the PRISHA community and redefine your style journey with us.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
