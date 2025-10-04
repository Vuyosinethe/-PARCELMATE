"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="glass-effect sticky top-0 z-50 w-full border-b border-border/40">
      <div className="container-enhanced">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Image
              src="/logo.jpeg"
              alt="ParcelMate Logo"
              width={40}
              height={40}
              className="w-8 h-8 md:w-10 md:h-10"
              priority
            />
            <span className="text-xl md:text-2xl font-bold text-primary">ParcelMate</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              About
            </Link>
            <Link href="/how-it-works" className="text-foreground hover:text-primary transition-colors font-medium">
              How It Works
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </Link>
            <Button asChild className="hover-lift">
              <a href="https://wa.me/27782196789" target="_blank" rel="noopener noreferrer">
                Order via WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="hover-lift">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border/40">
              <Link
                href="/"
                className="block px-3 py-3 text-foreground hover:text-primary transition-colors font-medium rounded-lg hover:bg-muted/50"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-3 text-foreground hover:text-primary transition-colors font-medium rounded-lg hover:bg-muted/50"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="/how-it-works"
                className="block px-3 py-3 text-foreground hover:text-primary transition-colors font-medium rounded-lg hover:bg-muted/50"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-3 text-foreground hover:text-primary transition-colors font-medium rounded-lg hover:bg-muted/50"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <div className="px-3 py-2">
                <Button asChild className="w-full">
                  <a href="https://wa.me/27782196789" target="_blank" rel="noopener noreferrer">
                    Order via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
