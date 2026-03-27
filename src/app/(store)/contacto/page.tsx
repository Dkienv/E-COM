export default function ContactoPage() {
  return (
    <div className="flex flex-col w-full bg-[#0a0a0a] min-h-screen py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Contáctanos</h1>
          <div className="w-20 h-1 bg-[#F5C518] mb-10"></div>
          <p className="text-zinc-400 text-lg mb-10">
            Estamos listos para asesorarlo en su próximo proyecto o resolver cualquier duda sobre nuestros equipos y servicios.
          </p>
          <div className="space-y-6 text-zinc-300">
            <div className="flex items-start gap-4">
              <span className="text-[#F5C518] mt-1">📍</span>
              <div>
                <strong className="block text-white mb-1">Dirección Central</strong>
                <p>Calle Principal 123, Colonia Centro<br />Ciudad de México, CDMX 01000</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-[#F5C518] mt-1">📧</span>
              <div>
                <strong className="block text-white mb-1">Correo Electrónico</strong>
                <p>contacto@cafequipos.com<br />ventas@cafequipos.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-[#F5C518] mt-1">📞</span>
              <div>
                <strong className="block text-white mb-1">Atención Telefónica</strong>
                <p>+52 55 1234 5678<br />Lunes a Viernes, 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-900 p-8 md:p-10">
          <h2 className="text-2xl font-black text-white uppercase tracking-wider mb-8">Envíenos un Mensaje</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="nombre" className="block tracking-wider text-xs font-bold text-zinc-400 uppercase mb-2">Nombre Completo</label>
              <input type="text" id="nombre" className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-[#F5C518] transition-colors" placeholder="Su nombre" />
            </div>
            <div>
              <label htmlFor="correo" className="block tracking-wider text-xs font-bold text-zinc-400 uppercase mb-2">Correo Electrónico</label>
              <input type="email" id="correo" className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-[#F5C518] transition-colors" placeholder="correo@empresa.com" />
            </div>
            <div>
              <label htmlFor="telefono" className="block tracking-wider text-xs font-bold text-zinc-400 uppercase mb-2">Teléfono</label>
              <input type="tel" id="telefono" className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-[#F5C518] transition-colors" placeholder="(55) 1234 5678" />
            </div>
            <div>
              <label htmlFor="mensaje" className="block tracking-wider text-xs font-bold text-zinc-400 uppercase mb-2">Comentario o Duda</label>
              <textarea id="mensaje" rows={4} className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-[#F5C518] transition-colors resize-none" placeholder="¿En qué podemos ayudarle?"></textarea>
            </div>
            <button type="button" className="w-full bg-[#F5C518] hover:bg-yellow-400 text-black font-bold uppercase tracking-widest py-4 transition-colors">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
