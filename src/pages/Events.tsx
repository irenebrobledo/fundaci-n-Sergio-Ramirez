import { motion } from "motion/react";
import { Calendar, MapPin, Ticket, ArrowRight, DollarSign } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Events() {
  const { t } = useTranslation();

  const events = [
    {
      title: "Cena de Gala Solidaria 2026",
      date: "15 de Junio, 2026",
      location: "Hotel Intercontinental, Salón Real",
      goal: "$50,000",
      raised: "$32,500",
      progress: 65,
      description: "Nuestra noche más importante del año enfocada en la recaudación de fondos para el programa de becas universitarias internacionales.",
      icon: DollarSign,
      color: "primary"
    },
    {
      title: "Torneo Abierto Sergio Ramirez",
      date: "22 de Julio, 2026",
      location: "Complejo Deportivo Municipal",
      goal: "$15,000",
      raised: "$8,200",
      progress: 54,
      description: "Un torneo relámpago donde scouts locales podrán observar el talento mientras recaudamos para equipamiento deportivo.",
      icon: Ticket,
      color: "green-600"
    },
    {
      title: "Maratón de Donaciones 12H",
      date: "10 de Agosto, 2026",
      location: "Transmisión en Vivo / Web",
      goal: "$25,000",
      raised: "$0",
      progress: 0,
      description: "Media jornada de transmisiones ininterrumpidas con invitados especiales, retos deportivos y subastas benéficas.",
      icon: Calendar,
      color: "blue-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 pb-40">
      <div className="mb-20 space-y-4">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-slate-900">
          Eventos de <br /> <span className="text-primary">Recaudación</span>
        </h1>
        <p className="text-slate-500 max-w-sm font-medium">Invierte en el futuro del deporte participando en nuestras iniciativas benéficas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
          >
            <div className="p-10 space-y-8 flex-1">
              <div className="flex justify-between items-start">
                <div className={`w-14 h-14 bg-slate-50 rounded-sm flex items-center justify-center text-primary border border-slate-100 shadow-sm`}>
                  <event.icon className="w-8 h-8" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Fecha Evento</p>
                  <p className="text-sm font-black text-slate-900 uppercase">{event.date}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl font-black uppercase tracking-tight text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center space-x-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <MapPin className="w-3 h-3" />
                  <span>{event.location}</span>
                </div>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recaudado</p>
                    <p className="text-3xl font-black text-primary tracking-tighter">{event.raised}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meta</p>
                    <p className="text-xl font-black text-slate-900 tracking-tighter">{event.goal}</p>
                  </div>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${event.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-primary" 
                  />
                </div>
              </div>
            </div>

            <button className="w-full bg-slate-900 text-white py-6 font-black uppercase tracking-widest text-xs hover:bg-primary transition-all flex items-center justify-center space-x-3">
              <span>Participar en Evento</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 bg-white border-2 border-primary rounded-lg p-12 md:p-20 text-center space-y-8 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 grayscale pointer-events-none">
           <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
           <h2 className="text-5xl md:text-7xl font-black text-slate-950 uppercase tracking-tighter leading-none">
             ¿Tienes una Idea <br /> de <span className="text-primary">Recaudación?</span>
           </h2>
           <p className="text-slate-500 text-lg font-medium">
             Si quieres organizar un evento en nombre de la Fundación Sergio Ramirez, estamos listos para apoyarte con logística y difusión.
           </p>
           <button className="bg-primary text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg inline-flex items-center group">
             Proponer Evento
             <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </div>
  );
}
