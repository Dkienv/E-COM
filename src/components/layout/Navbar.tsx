"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";

const productCategories = [
  { name: "Oficina", href: "/productos/oficina" },
  { name: "Negocio", href: "/productos/negocio" },
  { name: "Equipos Complementarios", href: "/productos/complementarios" },
  { name: "Instrumentos de Medición", href: "/productos/medicion" },
  { name: "Café en Grano y Accesorios", href: "/productos/cafe" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black tracking-tighter text-white group-hover:text-zinc-300 transition-colors">
                CAFEQUIPOS
              </span>
              <div className="h-4 w-4 rounded-full bg-[#F5C518]" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                Inicio
              </Link>
              
              {/* Dropdown for Productos */}
              <div 
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-zinc-300 hover:text-[#F5C518] transition-colors py-2">
                  Productos
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {dropdownOpen && (
                  <div className="absolute left-0 mt-0 w-64 rounded-md bg-zinc-900 border border-zinc-800 shadow-2xl py-2 animate-in fade-in slide-in-from-top-2">
                    {productCategories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-[#F5C518] transition-colors"
                      >
                        {category.name}
                      </Link>
                    ))}
                    <div className="border-t border-zinc-800 my-1"></div>
                    <Link
                      href="/productos"
                      className="block px-4 py-2 text-sm font-bold text-[#F5C518] hover:bg-zinc-800 transition-colors"
                    >
                      Ver Todos los Productos
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/servicios" className="text-sm font-medium text-zinc-300 hover:text-[#F5C518] transition-colors">
                Servicios
              </Link>
              <Link href="/nosotros" className="text-sm font-medium text-zinc-300 hover:text-[#F5C518] transition-colors">
                Nosotros
              </Link>
              <Link href="/contacto" className="text-sm font-medium text-zinc-300 hover:text-[#F5C518] transition-colors">
                Contacto
              </Link>
            </div>
          </div>

          {/* Cart & Mobile menu button */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 text-zinc-300 hover:text-[#F5C518] transition-colors">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5C518] text-[10px] font-bold text-black">
                0
              </span>
            </Link>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-zinc-300 hover:text-[#F5C518] transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link href="/" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors">
            Inicio
          </Link>
          <div className="px-3 py-2 text-base font-medium text-zinc-300">
            Productos
            <div className="mt-2 space-y-1 pl-4 border-l border-zinc-800">
              {productCategories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-400 hover:bg-zinc-900 hover:text-[#F5C518] transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/servicios" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors">
            Servicios
          </Link>
          <Link href="/nosotros" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors">
            Nosotros
          </Link>
          <Link href="/contacto" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors">
            Contacto
          </Link>
        </div>
      )}
    </nav>
  );
}
