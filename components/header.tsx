"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { Menu, ShoppingCart, Home, Info, Phone, LogOut, User } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { useCart } from "@/context/cart-context"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Playfair_Display } from "next/font/google" // Import the new font

// Initialize the Playfair Display font
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"], // Include weights you might use
  variable: "--font-playfair-display", // Define a CSS variable for the font
})

export default function Header() {
  const { user, logout } = useAuth()
  const { getTotalItems } = useCart()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/") // Redirect to home after logout
  }

  return (
    <header className="px-4 lg:px-6 h-20 flex items-center justify-between bg-white shadow-md">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/images/menlogo-removebg-preview.png" // Your specified logo image
          alt="PRISHA Logo"
          width={48} // Adjusted width for a more professional look
          height={48} // Adjusted height for a more professional look
          className="h-12 w-12 object-contain" // Tailwind classes for size and object-fit
        />
        <span className={`text-2xl font-extrabold ${playfairDisplay.className}`}>PRISHA</span> {/* Applied new font */}
      </Link>
      <nav className="hidden lg:flex gap-6">
        <Link
          href="/"
          className="text-sm font-medium hover:underline underline-offset-4 transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          href="/shop"
          className="text-sm font-medium hover:underline underline-offset-4 transition-colors duration-200"
        >
          Shop
        </Link>
        <Link
          href="/about"
          className="text-sm font-medium hover:underline underline-offset-4 transition-colors duration-200"
        >
          About
        </Link>
        <Link
          href="/contact"
          className="text-sm font-medium hover:underline underline-offset-4 transition-colors duration-200"
        >
          Contact
        </Link>
      </nav>
      <div className="hidden lg:flex items-center gap-4">
        {user && (
          <span className="text-sm font-medium flex items-center gap-1">
            <User className="h-4 w-4" />
            Hello, {user.name || user.email.split("@")[0]}!
          </span>
        )}
        <Button variant="ghost" size="icon" asChild>
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
            <span className="sr-only">Cart</span>
          </Link>
        </Button>
        {user ? (
          <Button onClick={handleLogout} className="flex items-center gap-1">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        ) : (
          <Button asChild>
            <Link href="/signin">Sign In</Link>
          </Button>
        )}
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden bg-transparent">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <Link href="/" className="flex items-center gap-2 pb-4">
            <Image
              src="/images/menlogo-removebg-preview.png" // Your specified logo image
              alt="PRISHA Logo"
              width={48} // Adjusted width for a more professional look
              height={48} // Adjusted height for a more professional look
              className="h-12 w-12 object-contain"
            />
            <span className={`text-2xl font-extrabold ${playfairDisplay.className}`}>PRISHA</span>{" "}
            {/* Applied new font */}
          </Link>
          <div className="grid gap-4 py-6">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold transition-colors duration-200">
              <Home className="h-5 w-5" />
              Home
            </Link>
            <Link href="/shop" className="flex items-center gap-2 text-lg font-semibold transition-colors duration-200">
              <ShoppingCart className="h-5 w-5" />
              Shop
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 text-lg font-semibold transition-colors duration-200"
            >
              <Info className="h-5 w-5" />
              About
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 text-lg font-semibold transition-colors duration-200"
            >
              <Phone className="h-5 w-5" />
              Contact
            </Link>
            <Link href="/cart" className="flex items-center gap-2 text-lg font-semibold transition-colors duration-200">
              <ShoppingCart className="h-5 w-5" />
              Cart ({getTotalItems()})
            </Link>
            {user ? (
              <Button onClick={handleLogout} className="w-full mt-4 flex items-center gap-2">
                <LogOut className="h-5 w-5" />
                Logout
              </Button>
            ) : (
              <Button asChild className="w-full mt-4">
                <Link href="/signin">Sign In</Link>
              </Button>
            )}
            {user && (
              <span className="text-sm font-medium text-center mt-2">
                Hello, {user.name || user.email.split("@")[0]}!
              </span>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
