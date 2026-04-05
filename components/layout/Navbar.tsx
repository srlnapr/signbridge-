"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <ShieldCheck className="w-4.5 h-4.5 text-white" size={18} />
            </div>
            <span className="font-bold text-gray-900 text-lg">SignBridge</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Tentang
            </Link>
            <Link href="/faq" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Kontak
            </Link>
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/sign-in">Masuk</Link>
            </Button>
            <Button size="sm" variant="gradient" asChild>
              <Link href="/sign-up">Daftar Gratis</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-3">
          <Link href="/about" className="block py-2 text-sm text-gray-700 font-medium">
            Tentang
          </Link>
          <Link href="/faq" className="block py-2 text-sm text-gray-700 font-medium">
            FAQ
          </Link>
          <Link href="/contact" className="block py-2 text-sm text-gray-700 font-medium">
            Kontak
          </Link>
          <div className="flex gap-3 pt-2 border-t">
            <Button variant="outline" size="sm" asChild className="flex-1">
              <Link href="/sign-in">Masuk</Link>
            </Button>
            <Button variant="gradient" size="sm" asChild className="flex-1">
              <Link href="/sign-up">Daftar</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
