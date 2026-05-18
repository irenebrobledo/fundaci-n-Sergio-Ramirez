import { Trophy, Instagram, Twitter, Facebook, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 text-secondary py-16 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-semibold uppercase tracking-wider">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black uppercase tracking-tight">Fundación <span className="text-primary">Sergio Ramirez</span></span>
          </div>
          <p className="text-slate-500 normal-case font-normal leading-relaxed tracking-normal">
            Impulsando el futuro del deporte de alto rendimiento. Conectamos talento con oportunidades reales en el fútbol profesional y becas universitarias.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-black text-slate-400 mb-6">Fundación</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-primary transition-colors">Sobre Nosotros</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Voluntariado</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Sponsors</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-black text-slate-400 mb-6">Atletas</h4>
          <ul className="space-y-4 font-semibold">
            <li><a href="#" className="hover:text-primary transition-colors">Directorio</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Becas</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Éxito</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-black text-slate-400 mb-6">Contacto</h4>
          <div className="flex space-x-4 mb-8">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 border border-slate-200 rounded-sm flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-2 text-slate-400 normal-case font-medium">
            <Mail className="w-4 h-4" />
            <span>contacto@fundacionsergioramirez.org</span>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-slate-100 text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          © 2026 Fundación Sergio Ramirez. Forjando el futuro del deporte.
        </p>
      </div>
    </footer>
  );
}
