import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import { AthleteProfile } from "../types";
import { Search, MapPin, Trophy, Target, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function Athletes() {
  const [athletes, setAthletes] = useState<AthleteProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchAthletes = async () => {
      try {
        const q = query(collection(db, "athletes"), where("status", "==", "active"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AthleteProfile));
        setAthletes(data);
      } catch (error) {
        console.error("Error fetching athletes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAthletes();
  }, []);

  const filteredAthletes = athletes.filter(a => 
    a.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 pb-40">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-slate-900">
            Directorio de <br /> <span className="text-primary">Talentos</span>
          </h1>
          <p className="text-slate-500 max-w-sm font-medium">Explora el futuro del deporte nacional. Scouts y universidades pueden contactar directamente.</p>
        </div>

        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Nombre o posición..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-sm py-4 pl-16 pr-8 focus:border-primary transition-all outline-none shadow-sm font-bold uppercase text-xs tracking-widest"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-96 bg-white border border-slate-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : filteredAthletes.length === 0 ? (
        <div className="text-center py-40 border-2 border-dashed border-slate-200 rounded-lg">
          <Trophy className="w-16 h-16 mx-auto mb-6 text-slate-200" />
          <h3 className="text-xl font-black uppercase text-slate-400">No hay resultados</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAthletes.map((athlete, i) => (
            <motion.div
              layout
              key={athlete.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="perspective-1000"
            >
              <Link to={`/profile/${athlete.userId}`} className="block group relative h-[450px]">
                <motion.div 
                  className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
                >
                  {/* Front: FIFA CARD */}
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <div className="h-full max-w-[300px] mx-auto overflow-hidden bg-[#D4AF37] p-2 shadow-2xl transition-all duration-500"
                         style={{ clipPath: 'polygon(10% 0%, 90% 0%, 100% 15%, 100% 85%, 50% 100%, 0% 85%, 0% 15%)' }}>
                      
                      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5D6] via-[#D4AF37] to-[#8B7322]" />

                      <div className="relative h-full border-2 border-[#8B7322]/30 rounded-sm bg-gradient-to-br from-white/20 to-transparent p-4 flex flex-col items-center">
                        <div className="absolute top-8 left-6 flex flex-col items-center text-[#4A3D06]">
                          <span className="text-4xl font-black leading-none">88</span>
                          <span className="text-[10px] font-black uppercase tracking-tighter border-t border-[#4A3D06]/20 mt-1">PRO</span>
                          <div className="w-6 h-[1px] bg-[#4A3D06]/30 my-2" />
                          <div className="flex flex-col items-center opacity-70">
                             <Trophy className="w-4 h-4 mb-1" />
                             <span className="text-[8px] font-black">{athlete.position?.substring(0, 3).toUpperCase() || 'ATR'}</span>
                          </div>
                        </div>

                        <div className="mt-4 w-40 h-52 bg-slate-900/10 rounded-lg flex items-end justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                           <span className="text-9xl font-black text-slate-900/5 -mb-8 leading-none">
                             {(athlete.fullName || 'A')[0]}
                           </span>
                        </div>

                        <div className="w-full text-center mt-4 border-y border-[#4A3D06]/20 py-2">
                           <h3 className="text-xl font-black uppercase tracking-tighter text-[#4A3D06] truncate">
                             {athlete.fullName?.split(' ').slice(0, 2).join(' ') || 'Atleta'}
                           </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-4 text-[#4A3D06]">
                           <div className="flex items-center space-x-2">
                             <span className="font-black text-xs">85</span>
                             <span className="text-[8px] font-bold uppercase opacity-60">PAC</span>
                           </div>
                           <div className="flex items-center space-x-2">
                             <span className="font-black text-xs">82</span>
                             <span className="text-[8px] font-bold uppercase opacity-60">DRI</span>
                           </div>
                           <div className="flex items-center space-x-2">
                             <span className="font-black text-xs">90</span>
                             <span className="text-[8px] font-bold uppercase opacity-60">SHO</span>
                           </div>
                           <div className="flex items-center space-x-2">
                             <span className="font-black text-xs">78</span>
                             <span className="text-[8px] font-bold uppercase opacity-60">DEF</span>
                           </div>
                        </div>

                        <div className="absolute bottom-6 flex justify-center w-full opacity-40">
                           <Trophy className="w-3 h-3 text-[#4A3D06]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Back: Motivational Phrase */}
                  <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="h-full max-w-[300px] mx-auto overflow-hidden bg-slate-900 p-2 shadow-2xl flex flex-col"
                         style={{ clipPath: 'polygon(10% 0%, 90% 0%, 100% 15%, 100% 85%, 50% 100%, 0% 85%, 0% 15%)' }}>
                      <div className="relative h-full border-2 border-primary/30 rounded-sm bg-gradient-to-br from-primary/20 to-transparent p-10 flex flex-col items-center justify-center text-center">
                         <Star className="w-10 h-10 text-primary mb-8" />
                         <p className="text-xl font-black uppercase tracking-tight text-white leading-tight mb-8 italic">
                           "{athlete.motivationalPhrase || 'El talento gana partidos, pero el trabajo en equipo y la inteligencia ganan campeonatos.'}"
                         </p>
                         <div className="bg-primary text-white px-4 py-2 rounded-sm text-[10px] font-black uppercase tracking-widest">
                           Ver Perfil Completo
                         </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
