import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 bg-[#050505] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <span className="text-2xl font-black tracking-tighter text-white group-hover:text-zinc-300 transition-colors">
                CAFEQUIPOS
              </span>
              <div className="h-4 w-4 rounded-full bg-[#F5C518]" />
            </Link>
            <p className="text-zinc-400 text-sm mt-4 leading-relaxed max-w-sm">
              Soluciones integrales en equipos de café para negocios, oficinas y el hogar con un toque de excelencia y diseño industrial.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400 hover:bg-[#F5C518] hover:text-black transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400 hover:bg-[#F5C518] hover:text-black transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400 hover:bg-[#F5C518] hover:text-black transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links: Productos */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Productos</h3>
            <ul className="space-y-4">
              <li><Link href="/productos/oficina" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Oficina</Link></li>
              <li><Link href="/productos/negocio" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Negocio</Link></li>
              <li><Link href="/productos/complementarios" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Equipos Complementarios</Link></li>
              <li><Link href="/productos/medicion" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Instrumentos de Medición</Link></li>
              <li><Link href="/productos/cafe" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Café y Accesorios</Link></li>
            </ul>
          </div>

          {/* Links: Servicios */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Servicios</h3>
            <ul className="space-y-4">
              <li><Link href="/servicios/mantenimiento" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Mantenimiento</Link></li>
              <li><Link href="/servicios/instalaciones" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Instalaciones</Link></li>
              <li><Link href="/servicios/repuestos" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Repuestos y Suministros</Link></li>
              <li><Link href="/servicios/asistencia" className="text-zinc-400 hover:text-[#F5C518] transition-colors text-sm">Asistencia Remota</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contacto</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <span className="text-[#F5C518]">📍</span>
                <span>Calle Principal 123, Ciudad de México, CDMX</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F5C518]">📧</span>
                <span>contacto@cafequipos.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F5C518]">📞</span>
                <span>+52 55 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/50 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Cafequipos. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacidad" className="hover:text-zinc-300 transition-colors">Aviso de Privacidad</Link>
            <Link href="/terminos" className="hover:text-zinc-300 transition-colors">Términos y Condiciones</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
