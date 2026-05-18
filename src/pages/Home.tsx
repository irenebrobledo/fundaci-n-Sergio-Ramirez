import { motion } from "motion/react";
import { ArrowRight, Trophy, Star, Users, Heart, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-32"
    >
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-30 shadow-inner">
           <img 
            src="/src/assets/images/foundation_hero_bg_1779118905270.png" 
            alt="Hero" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-8">
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-black text-white uppercase tracking-tight leading-[0.9]"
            >
              {t("home.hero.title")}
            </motion.h1>
            <motion.p 
               initial={{ y: 30, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
              className="text-slate-300 text-lg md:text-xl max-w-xl font-medium tracking-wide"
            >
              {t("home.hero.subtitle")}
            </motion.p>
            <motion.div 
               initial={{ y: 30, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/register" className="bg-primary text-white px-8 py-4 rounded-sm font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg flex items-center group">
                Aplicar Ahora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/athletes" className="bg-white text-slate-900 px-8 py-4 rounded-sm font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-md">
                Directorio
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { label: "Atletas Becados", value: "150+", icon: Star },
            { label: "Debut Profesionales", value: "24", icon: Trophy },
            { label: "Sponsors Oficiales", value: "12", icon: Users },
            { label: "Vidas Impactadas", value: "10k+", icon: Heart },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 border border-slate-200 rounded-lg shadow-sm group hover:border-primary transition-colors"
            >
              <div className="w-10 h-10 bg-slate-100 rounded-sm flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <stat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-4xl font-black tracking-tighter text-slate-900">{stat.value}</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fundraising Progress */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border-2 border-primary rounded-lg p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900">{t("home.fundraising.title")} 2026</h2>
              <p className="text-slate-500 font-medium tracking-tight uppercase text-xs">Ayúdanos a financiar más sueños deportivos.</p>
            </div>
            <div className="lg:col-span-2 space-y-8">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t("home.fundraising.raised")}</p>
                  <p className="text-5xl font-black text-primary tracking-tighter">$84,000</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t("home.fundraising.goal")}</p>
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">$120,000</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "70%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-primary" 
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-primary">70% Completado</span>
                  <span className="text-slate-400">{t("home.fundraising.missing")} $36,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-slate-900 py-32 overflow-hidden relative border-y-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-[0.9]">
                Nuestra <br /> <span className="text-[#F5F5F0]/20">Misión Especial</span>
              </h2>
              <div className="space-y-6 text-[#F5F5F0]/70 text-lg leading-relaxed">
                <p>
                  No solo formamos atletas; forjamos líderes. Creemos que el deporte es el vehículo más potente para la movilidad social y el desarrollo personal.
                </p>
                <p>
                  A través de becas, entrenamientos de élite y visibilidad ante scouts internacionales, aseguramos que el talento nunca se pierda por falta de recursos.
                </p>
              </div>
              <button className="text-white border-b-2 border-white/30 pb-2 font-bold uppercase tracking-widest hover:border-white transition-all">
                Conoce nuestra historia
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4 pt-12">
                 <div className="h-80 bg-white/5 rounded-3xl overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 </div>
                 <div className="h-60 bg-white/5 rounded-3xl overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1972&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 </div>
               </div>
               <div className="space-y-4">
                 <div className="h-60 bg-white/5 rounded-3xl overflow-hidden grayscale">
                    <img src="https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 </div>
                 <div className="h-80 bg-white/5 rounded-3xl overflow-hidden grayscale">
                    <img src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Athletes Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl font-bold uppercase tracking-tight mb-4">Talento con Impacto</h2>
            <p className="text-[#141414]/60 max-w-md">Descubre a los atletas que ya están marcando la diferencia en sus ligas.</p>
          </div>
          <Link to="/athletes" className="group flex items-center space-x-2 font-bold uppercase tracking-widest">
            <span>Ver todo el directorio</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Carlos Mendoza", pos: "Delantero", age: "17", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop" },
            { name: "Mateo Silva", pos: "Medio Ofensivo", age: "19", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop" },
            { name: "Julián Rivas", pos: "Portero", age: "18", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" }
          ].map((athlete, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative h-[350px] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                <img src={athlete.img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">{athlete.pos} · {athlete.age} años</p>
                <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">{athlete.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Stream Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="bg-white rounded-lg p-10 md:p-20 overflow-hidden relative border-2 border-primary shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-red-600 text-white px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest shadow-sm">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                <span>Live Event</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-slate-950 uppercase tracking-tighter leading-none">
                Mira el Próximo <br /> Tryout <span className="text-primary">Regional</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                Apoya a nuestras promesas en tiempo real. Sigue cada jugada, cada gol y cada victoria desde cualquier lugar.
              </p>
              <button className="bg-primary text-white px-10 py-4 rounded-sm font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg flex items-center group">
                Entrar al Live Stream
                <Play className="ml-2 w-5 h-5 fill-current" />
              </button>
            </div>
            <div className="relative aspect-video bg-slate-900 rounded-lg border-4 border-slate-200 flex items-center justify-center overflow-hidden shadow-xl">
               <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" referrerPolicy="no-referrer" />
               <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md mb-4 mx-auto animate-pulse">
                  <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
