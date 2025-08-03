"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const carouselItems = [
  {
    id: 1,
    image: "/22.jpg",
    alt: "Man in stylish casual wear",
    headline: "Elevate Your Style",
    description: "Discover the latest trends in men's fashion. Quality, comfort, and style for the modern gentleman.",
    linkText: "Shop New Arrivals",
    linkHref: "/shop",
  },
  {
    id: 2,
    image: "/11.jpg",
    alt: "Man in formal suit",
    headline: "Sophistication Redefined",
    description: "Explore our collection of premium suits and formal wear for every occasion.",
    linkText: "Discover Suits",
    linkHref: "/shop?category=suits",
  },
  {
    id: 3,
    image: "/33.jpg",
    alt: "Man in activewear",
    headline: "Performance Meets Style",
    description: "Gear up with our comfortable and durable activewear designed for your active lifestyle.",
    linkText: "Shop Activewear",
    linkHref: "/shop?category=activewear",
  },
]

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length)
  }, [])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselItems.length) % carouselItems.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(goToNext, 5000) // Auto-advance every 5 seconds
    return () => clearInterval(interval) // Clean up on unmount
  }, [goToNext])

  const currentItem = carouselItems[currentIndex]

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <Image
        src={currentItem.image || "/placeholder.svg"}
        alt={currentItem.alt}
        layout="fill"
        objectFit="cover"
        quality={100}
        className="z-0 transition-transform duration-1000 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center px-4">
        <div className="space-y-6 text-white max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg">
            {currentItem.headline}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">{currentItem.description}</p>
          <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-200 transition-all duration-300">
            <Link href={currentItem.linkHref}>{currentItem.linkText}</Link>
          </Button>
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 z-10"
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 z-10"
        onClick={goToNext}
        aria-label="Next slide"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-white scale-125" : "bg-gray-400/70 hover:bg-white/70"
            }`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
