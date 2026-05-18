import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { BlogPost } from "../types";
import { Megaphone, Calendar, Video, Play, ArrowRight } from "lucide-react";

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, "posts"), orderBy("publishedAt", "desc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Mock data for demo if no posts exist
  const mockPosts: Partial<BlogPost>[] = [
    { title: "Gran Inauguración de la Cancha Sergio Ramirez", category: "event", publishedAt: new Date().toISOString(), content: "Hoy celebramos un hito histórico..." },
    { title: "Técnicas de Entrenamiento Pro con Coach Silva", category: "training", publishedAt: new Date().toISOString(), content: "Aprende los secretos del mediocampista..." },
    { title: "Nueva Alianza con Adidas para Becas", category: "news", publishedAt: new Date().toISOString(), content: "Estamos orgullosos de anunciar este patrocinio..." }
  ];

  const displayPosts = posts.length > 0 ? posts : mockPosts as BlogPost[];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 pb-40">
      <div className="mb-20 space-y-4">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-slate-900">
          Noticias & <br /> <span className="text-primary">Actualidad</span>
        </h1>
        <p className="text-slate-500 max-w-sm font-medium">Mantente al día con los eventos, convocatorias y vida de la fundación.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Featured Video / Live Teaser */}
        <div className="lg:col-span-2 space-y-12">
           <div className="group relative aspect-video bg-slate-900 border-4 border-white rounded-lg overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-slate-950/80 to-transparent">
                 <div className="inline-flex items-center space-x-2 bg-red-600 text-white px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest mb-4 w-fit shadow-md">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    <span>Watch Training Session</span>
                 </div>
                 <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-none">
                    Intensidad Pura: <br /> Entrenamiento Pro
                 </h2>
                 <p className="text-slate-300 text-sm max-w-md font-medium">Mira cómo se preparan nuestros talentos para el debut profesional. Tácticas de alto rendimiento reveladas.</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform">
                 <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-white border-b-[10px] border-b-transparent ml-2" />
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {displayPosts.map((post, i) => (
                <motion.article 
                  key={post.id || i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="bg-white border border-slate-200 rounded-lg p-10 space-y-6 shadow-sm hover:shadow-md transition-all border-b-4 hover:border-primary"
                >
                  <div className={`w-10 h-10 rounded-sm flex items-center justify-center ${
                    post.category === 'news' ? 'bg-primary/10 text-primary' : 
                    post.category === 'event' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {post.category === 'news' ? <Megaphone className="w-5 h-5" /> : post.category === 'event' ? <Calendar className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-black uppercase tracking-tight leading-tight text-slate-900">{post.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed font-medium">
                      {post.content}
                    </p>
                  </div>
                  <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest group text-primary">
                    <span>Leer más</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.article>
              ))}
           </div>
        </div>

        {/* Sidebar: Categories and Sponsors */}
        <div className="space-y-12">
          <div className="bg-primary text-white p-10 rounded-lg space-y-8 shadow-lg">
            <h3 className="text-sm font-black uppercase tracking-widest text-white/40">Categorías</h3>
            <ul className="space-y-5">
              {['Últimas Noticias', 'Eventos Próximos', 'Clínicas Deportivas'].map((cat, i) => (
                <li key={i} className="flex justify-between items-center group cursor-pointer border-b border-white/10 pb-3">
                  <span className="text-sm font-bold uppercase tracking-wide group-hover:pl-2 transition-all">{cat}</span>
                  <div className="w-4 h-4 text-white/30 group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-10 rounded-lg space-y-8 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Patrocinadores</h3>
            <div className="grid grid-cols-2 gap-8 opacity-40 filter grayscale">
              <div className="h-4 bg-slate-200 rounded-full"></div>
              <div className="h-4 bg-slate-200 rounded-full"></div>
              <div className="h-4 bg-slate-200 rounded-full"></div>
              <div className="h-4 bg-slate-200 rounded-full"></div>
            </div>
            <button className="w-full py-4 text-[10px] font-black uppercase tracking-widest border border-slate-100 rounded-sm hover:bg-surface transition-all text-slate-500">
              New Partnership
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
