import { HelpCircle } from "lucide-react";

export default function NosotrosPage() {
  return (
    <div className="flex flex-col w-full bg-[#0a0a0a] min-h-screen">
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8">Nuestra Historia</h1>
        <div className="w-20 h-1 bg-[#F5C518] mb-12"></div>
        <div className="text-zinc-300 text-lg leading-relaxed flex flex-col gap-6 max-w-4xl">
          <p>En Cafequipos, entendemos que el café no es solo una bebida, es el motor de su negocio y el centro de sus mañanas. Fundados bajo los principios de precisión, durabilidad y excelencia editorial, nos hemos posicionado como el proveedor preferido de maquinaria industrial y complementos de café.</p>
          <p>Seleccionamos meticulosamente cada equipo que ofrecemos, garantizando que cumpla con los estándares más estrictos de calidad internacional. Nuestro equipo está compuesto por expertos apasionados que entienden la técnica detrás de la taza perfecta.</p>
        </div>
      </section>

      <section className="py-20 bg-zinc-950 border-t border-zinc-900 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Preguntas Frecuentes</h2>
            <div className="w-16 h-1 bg-[#F5C518] mx-auto"></div>
          </div>
          
          {/* FAQ Accordion */}
          <div className="space-y-4">
            {[
              { q: "¿Tienen cobertura nacional?", a: "Sí, enviamos e instalamos equipos en toda la república con técnicos certificados." },
              { q: "¿Ofrecen garantía en sus equipos?", a: "Todos nuestros equipos industriales cuentan con al menos 1 año de garantía directa, más opciones de extensión y pólizas de servicio." },
              { q: "¿Proveen capacitación para el uso de la maquinaria?", a: "Absolutamente. Toda venta de equipo industrial incluye una sesión de capacitación para su personal, asegurando el uso óptimo y cuidado preventivo de las máquinas." },
            ].map((faq, i) => (
              <details key={i} className="group border border-zinc-800 bg-black [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between p-6 text-white font-bold hover:text-[#F5C518] transition-colors">
                  <span className="text-lg">{faq.q}</span>
                  <span className="transition duration-300 group-open:-rotate-180 text-[#F5C518]">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-zinc-400">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
