import Link from "next/link";
import { ArrowRight, Star, ShieldCheck, Wrench } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1517256084534-ebce5f5600c3?q=80&w=2070&auto=format&fit=crop")' }}
        >
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row items-center">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-tight mb-6">
              EQUIPOS DE CAFÉ <br />
              <span className="text-[#F5C518]">SIN CONCESIONES</span>
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-zinc-300 mb-10 font-medium">
              Soluciones integrales para cafeterías, oficinas y el hogar. Ingeniería de precisión para la taza perfecta, todos los días.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                href="/productos" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-[#F5C518] rounded-none hover:bg-yellow-400 transition-colors uppercase tracking-widest"
              >
                Explorar Catálogo <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                href="/contacto" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-zinc-700 hover:border-white hover:bg-white hover:text-black transition-all rounded-none uppercase tracking-widest"
              >
                Solicitar Asesoría
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categorías Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-2">Nuestras Categorías</h2>
              <div className="h-1 w-20 bg-[#F5C518]"></div>
            </div>
            <Link href="/productos" className="hidden md:flex items-center text-[#F5C518] font-bold hover:text-white transition-colors mt-4 md:mt-0">
              Ver Catálogo Completo <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category 1 */}
            <Link href="/productos/negocio" className="group relative h-96 overflow-hidden bg-zinc-900 border border-zinc-900 hover:border-[#F5C518] transition-colors col-span-1 md:col-span-2">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="inline-block px-3 py-1 bg-[#F5C518] text-black text-xs font-bold tracking-wider uppercase mb-3 transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">Equipos de Alto Rendimiento</span>
                <h3 className="text-3xl font-black text-white tracking-tight">Negocios y Cafeterías</h3>
              </div>
            </Link>

            {/* Category 2 */}
            <Link href="/productos/oficina" className="group relative h-96 overflow-hidden bg-zinc-900 border border-zinc-900 hover:border-[#F5C518] transition-colors">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1968&auto=format&fit=crop")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-black text-white tracking-tight">Equipos para Oficina</h3>
              </div>
            </Link>

            {/* Category 3 */}
            <Link href="/productos/complementarios" className="group relative h-80 overflow-hidden bg-zinc-900 border border-zinc-900 hover:border-[#F5C518] transition-colors">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60 mix-blend-luminosity group-hover:mix-blend-normal" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-black text-white tracking-tight">Equipos Complementarios</h3>
              </div>
            </Link>

            {/* Category 4 */}
            <Link href="/productos/medicion" className="group relative h-80 overflow-hidden bg-zinc-900 border border-zinc-900 hover:border-[#F5C518] transition-colors">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60 mix-blend-luminosity group-hover:mix-blend-normal" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1577401239170-897940bb20d6?q=80&w=1974&auto=format&fit=crop")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-black text-white tracking-tight">Instrumentos de Medición</h3>
              </div>
            </Link>

            {/* Category 5 */}
            <Link href="/productos/cafe" className="group relative h-80 overflow-hidden bg-zinc-900 border border-zinc-900 hover:border-[#F5C518] transition-colors">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60 mix-blend-luminosity group-hover:mix-blend-normal" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524350876685-274059332603?q=80&w=2071&auto=format&fit=crop")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-black text-white tracking-tight">Café en Grano y Accesorios</h3>
              </div>
            </Link>
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <Link href="/productos" className="inline-flex items-center text-[#F5C518] font-bold hover:text-white transition-colors">
              Ver Catálogo Completo <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Brand Statement */}
      <section className="py-24 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Star className="h-12 w-12 text-[#F5C518] mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight mb-8">
            NO VENDEMOS MÁQUINAS.<br />
            ENTREGAMOS UNA <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C518] to-yellow-200">VENTAJA COMPETITIVA.</span>
          </h2>
          <p className="text-xl text-zinc-400 font-medium">
            Cafequipos nace con una visión industrial-editorial de la cultura del café. Diseñamos espacios, seleccionamos la maquinaria adecuada y garantizamos el funcionamiento ininterrumpido de su negocio. La excelencia no es una opción, es nuestro estándar.
          </p>
        </div>
      </section>

      {/* 4. Servicios Preview */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">Soporte Técnico Especializado</h2>
            <div className="h-1 w-20 bg-[#F5C518] mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-zinc-400">Nuestro compromiso no termina con la venta. Ofrecemos un ecosistema de servicios para mantener su operación al 100%.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-[#F5C518] transition-colors group">
              <Wrench className="h-10 w-10 text-[#F5C518] mb-6 transform group-hover:-rotate-12 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">Mantenimiento Preventivo</h3>
              <p className="text-zinc-400 mb-6">Programas diseñados para prolongar la vida útil de sus equipos y evitar paros inesperados en su operación.</p>
              <Link href="/servicios/mantenimiento" className="text-sm font-bold tracking-widest uppercase text-[#F5C518] hover:text-white transition-colors flex items-center">
                Conocer Más <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-[#F5C518] transition-colors group">
              <ShieldCheck className="h-10 w-10 text-[#F5C518] mb-6 transform group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">Instalaciones Profesionales</h3>
              <p className="text-zinc-400 mb-6">Configuración, calibración y puesta en marcha por técnicos certificados bajo estándares internacionales.</p>
              <Link href="/servicios/instalaciones" className="text-sm font-bold tracking-widest uppercase text-[#F5C518] hover:text-white transition-colors flex items-center">
                Conocer Más <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-[#F5C518] transition-colors group">
              <Star className="h-10 w-10 text-[#F5C518] mb-6 transform group-hover:rotate-12 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">Asistencia Remota</h3>
              <p className="text-zinc-400 mb-6">Diagnóstico rápido y solución de problemas vía telefónica o videollamada para minimizar tiempos muertos.</p>
              <Link href="/servicios/asistencia" className="text-sm font-bold tracking-widest uppercase text-[#F5C518] hover:text-white transition-colors flex items-center">
                Conocer Más <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
