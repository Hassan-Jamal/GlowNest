import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/glownest-logo.jpeg"
                alt="GlowNest"
                width={160}
                height={50}
                className="h-10 w-auto object-contain opacity-95"
              />
            </Link>
            <p className="text-sm text-white/80">Beauty feels like home. Premium skincare, makeup, haircare & fragrance.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--gold-light)]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white/80 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-white/80 transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white/80 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white/80 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--gold-light)]">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--gold)]" />
                <a href="tel:03030824536" className="hover:text-[var(--gold-light)]">03030824536</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--gold)]" />
                <a href="mailto:glownest.beautyproducts@gmail.com" className="hover:text-[var(--gold-light)]">glownest.beautyproducts@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-[var(--gold)]" />
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--gold-light)]">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1HSHGvytxL/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold-light)] transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/glownest.beautyproducts?igsh=MXdkNDJodjY2cXh5cw==" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold-light)] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[var(--gold-light)] transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/80">
          <p>&copy; {new Date().getFullYear()} GlowNest – Beauty feels like home. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
