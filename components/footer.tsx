import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-12 md:py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">PRISHA</h3>
          <p className="text-sm">
            Elevating your style with premium men's fashion. Quality, comfort, and modern designs.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Quick Links</h3>
          <nav className="flex flex-col space-y-2">
            <Link href="/" className="text-sm hover:text-white transition-colors duration-200">
              Home
            </Link>
            <Link href="/shop" className="text-sm hover:text-white transition-colors duration-200">
              Shop
            </Link>
            <Link href="/about" className="text-sm hover:text-white transition-colors duration-200">
              About Us
            </Link>
            <Link href="/contact" className="text-sm hover:text-white transition-colors duration-200">
              Contact
            </Link>
          </nav>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Contact Info</h3>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4" />
            <span>Shashankgawai11@Gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4" />
            <span>9653496510</span>
          </div>
          <div className="flex gap-4 mt-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-6 w-6 hover:text-white transition-colors duration-200" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-6 w-6 hover:text-white transition-colors duration-200" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 hover:text-white transition-colors duration-200" />
            </Link>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Newsletter</h3>
          <p className="text-sm">Sign up for exclusive offers and updates.</p>
          <form className="flex gap-2">
            <Input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-white"
            />
            <Button type="submit" className="bg-white text-gray-900 hover:bg-gray-200 transition-colors">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Shashank Gawai. All rights reserved.
      </div>
    </footer>
  )
}
