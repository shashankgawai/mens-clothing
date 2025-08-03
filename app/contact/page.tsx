import Header from "@/components/header"
import Footer from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1 py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-12">Contact Us</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <Input id="name" type="text" placeholder="Your Name" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="your@example.com" required />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <Input id="subject" type="text" placeholder="Regarding your order..." required />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Your message here..." rows={5} required />
                </div>
                <Button type="submit" className="w-full py-3 text-base font-semibold">
                  Submit Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 flex flex-col justify-between">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Details</h2>
              <div className="space-y-6 text-lg text-gray-700">
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-gray-700" />
                  <span>Shashankgawai11@Gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-gray-700" />
                  <span>9653496510</span>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-gray-700 mt-1" />
                  <span>
                    Trimurti Nagar
                    <br />
                    Dombivli , Maharashtra
                    <br />
                    india, 421201
                  </span>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Business Hours</h3>
                <p className="text-lg text-gray-700">
                  Monday - Friday: 9:00 AM - 6:00 PM (EST)
                  <br />
                  Saturday: 10:00 AM - 4:00 PM (EST)
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
