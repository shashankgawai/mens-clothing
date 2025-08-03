import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <Image
        src="/images/hero-background.png"
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        quality={100}
        className="z-0"
      />
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center px-4">
        <div className="space-y-6 text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg">
            Elevate Your Style
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            Discover the latest trends in men's fashion. Quality, comfort, and style for the modern gentleman.
          </p>
          <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-200 transition-all duration-300">
            <Link href="/shop">Shop New Arrivals</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
