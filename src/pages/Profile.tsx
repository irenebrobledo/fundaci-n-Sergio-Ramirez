import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { AthleteProfile } from "../types";
import { motion } from "motion/react";
import { Trophy, Target, Star, Play, MapPin, Share2, Plus, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
  const { id } = useParams();
  const [athlete, setAthlete] = useState<AthleteProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newAchievement, setNewAchievement] = useState("");

  useEffect(() => {
    const fetchAthlete = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, "athletes", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setAthlete({ id: docSnap.id, ...docSnap.data() } as AthleteProfile);
        }
      } catch (error) {
        console.error("Error fetching athlete:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAthlete();
  }, [id]);

  const addAchievement = async () => {
    if (!athlete || !newAchievement) return;
    try {
      const updatedAchievements = [...athlete.achievements, newAchievement];
      await updateDoc(doc(db, "athletes", athlete.id), {
        achievements: updatedAchievements
      });
      setAthlete({ ...athlete, achievements: updatedAchievements });
      setNewAchievement("");
    } catch (error) {
      console.error("Error updating achievements:", error);
    }
  };

  const isMyProfile = auth.currentUser?.uid === athlete?.userId;

  if (loading) return <div className="py-40 text-center uppercase tracking-widest font-bold">Cargando Perfil...</div>;
  if (!athlete) return <div className="py-40 text-center uppercase tracking-widest font-bold">Atleta no encontrado</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 pb-40">
      <Link to="/athletes" className="inline-flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary mb-12 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Volver al Directorio</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar: Photo and Quick Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="aspect-[3/4] bg-slate-900 border-4 border-white rounded-lg overflow-hidden flex items-center justify-center relative shadow-xl">
            <span className="text-9xl font-black text-white/5 uppercase tracking-tighter">
              {athlete.fullName.split(' ').map(n => n[0]).join('')}
            </span>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex flex-col justify-end p-10">
               <div className="bg-primary text-white px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest w-fit mb-4 shadow-lg">
                 Top Prospect
               </div>
               <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none">{athlete.fullName}</h1>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-10 space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deporte</span>
              <span className="text-sm font-black uppercase text-slate-900">{athlete.sport || 'Fútbol'}</span>
            </div>
            <div className="w-full h-[1px] bg-slate-100" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Posición</span>
              <span className="text-sm font-black uppercase text-slate-900">{athlete.position}</span>
            </div>
            <div className="w-full h-[1px] bg-slate-100" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Status</span>
              <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-3 py-1 rounded-sm border border-green-100">{athlete.status}</span>
            </div>
          </div>

          {/* Technical Sheet */}
          <div className="bg-slate-900 text-white rounded-lg p-10 space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl" />
            <h3 className="text-xl font-black uppercase tracking-tight border-b-2 border-primary/30 pb-4 relative z-10">Ficha Técnica</h3>
            <div className="grid grid-cols-2 gap-8 relative z-10">
              <div className="space-y-1">
                <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Procedencia</p>
                <p className="font-bold text-sm truncate uppercase">{athlete.origin || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Inicio Pro</p>
                <p className="font-bold text-sm uppercase">{athlete.startAge || '0'} Años</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Estatura</p>
                <p className="font-bold text-sm uppercase">{athlete.height || '--'} cm</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Peso</p>
                <p className="font-bold text-sm uppercase">{athlete.weight || '--'} kg</p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 relative z-10">
              <p className="text-[8px] font-black text-primary uppercase tracking-widest mb-1">Mejor Récord / Ranking</p>
              <p className="text-lg font-black italic tracking-tighter text-white uppercase">{athlete.bestRank || 'SIN REGISTRO OFICIAL'}</p>
            </div>
          </div>

          <button className="w-full bg-primary text-white py-6 rounded-sm font-black uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center space-x-3 shadow-xl shadow-primary/20">
            <Share2 className="w-5 h-5" />
            <span>Compartir Perfil</span>
          </button>
        </div>

        {/* Main Content: Story, Achievements, Highlights */}
        <div className="lg:col-span-8 space-y-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-3 text-slate-900 border-b-4 border-primary pb-4 w-fit">
              <Target className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-black uppercase tracking-tight">Aspiraciones</h2>
            </div>
            <div className="bg-white border border-slate-200 p-12 rounded-lg text-lg text-slate-700 leading-relaxed font-medium shadow-sm italic">
              "{athlete.aspirations || 'El atleta no ha compartido sus aspiraciones aún.'}"
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between border-b-4 border-slate-100 pb-4">
              <div className="flex items-center space-x-3 text-slate-900">
                <Trophy className="w-8 h-8 text-primary" />
                <h2 className="text-3xl font-black uppercase tracking-tight">Bitácora de Logros</h2>
              </div>
              {isMyProfile && (
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-[10px] font-black uppercase tracking-widest bg-slate-50 border border-slate-100 px-4 py-2 rounded-sm hover:bg-slate-100 transition-colors"
                >
                  {isEditing ? 'Cerrar' : '+ Agregar Logro'}
                </button>
              )}
            </div>

            {isEditing && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex space-x-4 mb-8"
              >
                <input 
                  value={newAchievement}
                  onChange={(e) => setNewAchievement(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-widest outline-none focus:border-primary"
                  placeholder="LOGRO O TÍTULO..."
                />
                <button 
                  onClick={addAchievement}
                  className="bg-primary text-white px-8 rounded-sm font-black uppercase text-[10px] tracking-widest shadow-md"
                >
                  Guardar
                </button>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {athlete.achievements.length > 0 ? (
                athlete.achievements.map((achievement, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start space-x-6 bg-white border border-slate-200 p-8 rounded-lg shadow-sm border-l-4 border-l-primary"
                  >
                    <div className="w-10 h-10 bg-surface text-primary rounded-sm flex items-center justify-center shrink-0 border border-slate-50 shadow-sm">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <p className="text-sm font-bold tracking-normal leading-tight text-slate-700 uppercase">{achievement}</p>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-16 border-2 border-dashed border-slate-100 rounded-lg text-center text-slate-300 uppercase font-black tracking-widest text-[10px]">
                  Sin registros en la bitácora
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center space-x-3 text-slate-900 border-b-4 border-primary pb-4 w-fit">
              <Play className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-black uppercase tracking-tight">Highlight Reel</h2>
            </div>
            <div className="group relative aspect-video bg-slate-900 border-4 border-white rounded-lg overflow-hidden flex items-center justify-center shadow-2xl">
               <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
               <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-xl group-hover:scale-110 transition-transform cursor-pointer">
                  <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
               </div>
               <div className="absolute bottom-8 left-8 text-white/50 text-[10px] font-black uppercase tracking-widest bg-black/40 px-3 py-1 rounded-sm">
                 Film: Training Session Release 1.0
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
