import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { Heart, Trophy, Users, Megaphone, CheckCircle2, ArrowRight } from "lucide-react";
import { auth, db } from "../lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { UserRole } from "../types";

type UserType = "athlete" | "volunteer" | "donor" | "sponsor";

export default function Register() {
  const [selectedType, setSelectedType] = useState<UserType>("athlete");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const types = [
    { id: "athlete", label: "Atleta", icon: Trophy, description: "Busco una oportunidad en el deporte." },
    { id: "volunteer", label: "Voluntario", icon: Users, description: "Quiero donar mi tiempo y talento." },
    { id: "donor", label: "Donante", icon: Heart, description: "Quiero apoyar económicamente." },
    { id: "sponsor", label: "Patrocinador", icon: Megaphone, description: "Empresa que busca impacto social." },
  ];

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      // 1. Create User in Auth
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: data.fullName });

      // 2. Create User Doc in Firestore
      const userRole = selectedType as UserRole;
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: data.email,
        displayName: data.fullName,
        role: userRole,
        createdAt: new Date().toISOString(),
      });

      // 3. Specific data for Athletes
      if (selectedType === "athlete") {
        await setDoc(doc(db, "athletes", user.uid), {
          userId: user.uid,
          fullName: data.fullName,
          position: data.position || "N/A",
          sport: data.sport || "Fútbol",
          origin: data.origin || "No especificado",
          startAge: Number(data.startAge) || 0,
          bestRank: data.bestRank || "",
          motivationalPhrase: data.motivationalPhrase || "",
          height: data.height || "",
          weight: data.weight || "",
          achievements: [],
          aspirations: data.aspirations || "",
          status: "active",
          scholarshipInterest: true,
          proDebutGoal: true,
        });
      }

      setIsSuccess(true);
      reset();
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="space-y-8"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-bold uppercase tracking-tighter">¡Registro Exitoso!</h2>
          <p className="text-[#141414]/60">
            Tu solicitud ha sido recibida. Pronto nos pondremos en contacto contigo para los siguientes pasos.
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="bg-[#141414] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest"
          >
            Volver
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Side: Info */}
        <div className="space-y-12">
          <div>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-none mb-8 text-slate-900">
              Únete a la <br /> <span className="text-primary">Élite.</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-sm font-medium leading-relaxed">
              Selecciona tu perfil y forma parte de la red de talento más influyente del deporte nacional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {types.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id as UserType)}
                className={`p-10 rounded-lg text-left transition-all duration-300 border-2 shadow-sm ${
                  selectedType === type.id 
                  ? "bg-slate-900 border-slate-900 text-white" 
                  : "bg-white border-slate-100 hover:border-primary/30"
                }`}
              >
                <div className={`w-12 h-12 rounded-sm flex items-center justify-center mb-6 shadow-md transition-colors ${
                  selectedType === type.id ? "bg-primary text-white" : "bg-slate-50 text-primary"
                }`}>
                  <type.icon className="w-6 h-6" />
                </div>
                <h3 className="font-black uppercase tracking-widest text-sm mb-2">{type.label}</h3>
                <p className={`text-[10px] font-bold uppercase tracking-tight ${selectedType === type.id ? "text-white/40" : "text-slate-400"}`}>
                  {type.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.div 
           key={selectedType}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="bg-white p-10 md:p-16 rounded-lg shadow-2xl border border-slate-100"
        >
          <div className="mb-12 border-b-4 border-primary pb-8 w-fit">
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900">Registro: {selectedType}</h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Paso 01: Información Básica</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nombre Completo</label>
              <input 
                {...register("fullName", { required: true })}
                className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                placeholder="PRO ATLETA"
              />
              {errors.fullName && <span className="text-red-500 text-[10px] uppercase font-black">Campo Requerido</span>}
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Profesional</label>
              <input 
                {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                type="email"
                className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                placeholder="EMAIL@SPORT.COM"
              />
              {errors.email && <span className="text-red-500 text-[10px] uppercase font-black">Email No Válido</span>}
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Secure Password</label>
              <input 
                {...register("password", { required: true, minLength: 6 })}
                type="password"
                className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all" 
                placeholder="******"
              />
            </div>

            <AnimatePresence mode="wait">
              {selectedType === "athlete" && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deporte</label>
                      <input 
                        {...register("sport")}
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                        placeholder="EJ. FÚTBOL"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Posición / Especialidad</label>
                      <input 
                        {...register("position")}
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                        placeholder="EJ. DELANTERO CENTRO"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ciudad de Origen</label>
                      <input 
                        {...register("origin")}
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                        placeholder="CIUDAD, PAÍS"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Edad de Inicio</label>
                      <input 
                        {...register("startAge")}
                        type="number"
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all" 
                        placeholder="EJ. 6"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Estatura (cm)</label>
                      <input 
                        {...register("height")}
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all" 
                        placeholder="180"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Peso (kg)</label>
                      <input 
                        {...register("weight")}
                        className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all" 
                        placeholder="75"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mejor Récord / Ranking</label>
                    <input 
                      {...register("bestRank")}
                      className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                      placeholder="EJ. 10.5s EN 100m / TOP 5 NACIONAL"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Frase Motivacional</label>
                    <input 
                      {...register("motivationalPhrase")}
                      className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300 italic" 
                      placeholder="NINGÚN SUEÑO ES DEMASIADO GRANDE"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brief de Aspiraciones</label>
                    <textarea 
                      {...register("aspirations")}
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-100 rounded-sm p-4 text-sm font-bold uppercase tracking-wider focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-slate-300" 
                      placeholder="DESCRIBE TUS METAS..."
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-5 rounded-sm font-black uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center space-x-3 shadow-lg shadow-primary/20 disabled:opacity-50"
            >
              <span>{loading ? "PROCESANDO..." : "CONFIRMAR REGISTRO"}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
