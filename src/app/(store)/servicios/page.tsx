import { Wrench, ShieldCheck, Star } from "lucide-react";

export default function ServiciosPage() {
  return (
    <div className="flex flex-col w-full bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Servicios <span className="text-[#F5C518]">Especializados</span></h1>
        <div className="w-20 h-1 bg-[#F5C518] mx-auto mb-10"></div>
        <p className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto font-medium">
          Mantenemos su operación fluyendo. Nuestro equipo de ingenieros y técnicos certificados está disponible para garantizar la continuidad de su negocio.
        </p>
      </section>

      {/* Services List */}
      <section className="py-16 bg-zinc-950 border-t border-zinc-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="space-y-12 md:space-y-24">
            
            {/* Service 1 */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="h-64 w-full bg-black border border-zinc-800 flex items-center justify-center p-8 group hover:border-[#F5C518] transition-colors">
                  <Wrench className="h-24 w-24 text-zinc-800 group-hover:text-[#F5C518] transition-colors" />
                </div>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-black text-white tracking-tight mb-4">Mantenimiento Preventivo y Correctivo</h2>
                <p className="text-zinc-400 mb-6 text-lg">Extendemos la vida útil de su inversión a través de pólizas de mantenimiento diseñadas a la medida de su flujo de trabajo. Diagnóstico profundo, descalcificación, calibración de presiones y reemplazo de piezas de desgaste.</p>
                <ul className="space-y-2 text-zinc-300 font-medium">
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Pólizas Anuales</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Revisiones Trimestrales</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Visitas de Emergencia</li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <div className="md:w-1/2">
                <div className="h-64 w-full bg-black border border-zinc-800 flex items-center justify-center p-8 group hover:border-[#F5C518] transition-colors">
                  <ShieldCheck className="h-24 w-24 text-zinc-800 group-hover:text-[#F5C518] transition-colors" />
                </div>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-black text-white tracking-tight mb-4">Instalaciones Profesionales</h2>
                <p className="text-zinc-400 mb-6 text-lg">Aseguramos que su equipo opere al 100% de su capacidad desde el día uno. Validamos requerimientos eléctricos e hidráulicos antes de montar, garantizando una operación fluida.</p>
                <ul className="space-y-2 text-zinc-300 font-medium">
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Análisis de Dureza del Agua</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Instalación de Filtros</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Capacitación Inicial</li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="h-64 w-full bg-black border border-zinc-800 flex items-center justify-center p-8 group hover:border-[#F5C518] transition-colors">
                  <Star className="h-24 w-24 text-zinc-800 group-hover:text-[#F5C518] transition-colors" />
                </div>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-black text-white tracking-tight mb-4">Asistencia Remota y Repuestos</h2>
                <p className="text-zinc-400 mb-6 text-lg">Stock permanente de refacciones originales para las marcas líderes del mercado. Y si necesita ayuda inmediata, la asistencia en video reduce los tiempos de inactividad un 40%.</p>
                <ul className="space-y-2 text-zinc-300 font-medium">
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Venta de Refacciones</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Soporte Técnico Telefónico</li>
                  <li className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-[#F5C518]" /> Videodiagnóstico</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
