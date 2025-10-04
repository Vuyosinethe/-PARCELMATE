import Link from "next/link"
import { Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border/40">
      <div className="container-enhanced section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">ParcelMate</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Student-run delivery service making campus life easier, one package at a time.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://wa.me/27782196789"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/ParcelMateJohannesburg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
              <a
                href="https://tiktok.com/@Parcelmatejhb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Quick Links</h4>
            <div className="space-y-3">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link
                href="/how-it-works"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                How It Works
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Contact</h4>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                StoreSmart, Cnr Empire & Hillside Road
                <br />
                Parktown, Johannesburg 2193
              </p>
              <a
                href="https://wa.me/27782196789"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:text-primary/80 transition-colors font-medium"
              >
                WhatsApp: 078 219 6789
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Service Area</h4>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Braamfontein</p>
              <p className="text-sm text-muted-foreground">Parktown</p>
              <p className="text-sm text-muted-foreground">Student residences around Wits University</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 ParcelMate. Powered by DashBite. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground font-medium">Made with ❤️ by students, for students</p>
          </div>
          <div className="mt-6 pt-4 border-t border-border/20 text-center">
            <p className="text-xs text-muted-foreground/80">ParcelMate is a service of DashBite (Pty) Ltd</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
