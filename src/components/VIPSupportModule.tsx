import React from "react";
import { motion } from "motion/react";
import { 
  Headphones, 
  Clock, 
  ShieldCheck, 
  Zap, 
  PhoneCall, 
  MessageSquare, 
  Calendar, 
  Star,
  CheckCircle2,
  ArrowRight,
  UserCheck
} from "lucide-react";

export function VIPSupportModule() {
  const supportFeatures = [
    {
      icon: <Clock size={24} />,
      title: 'Respuesta en < 15 min',
      desc: 'Tu cuenta tiene prioridad absoluta en nuestra cola de atención.'
    },
    {
      icon: <UserCheck size={24} />,
      title: 'Concierge Fiscal Dedicado',
      desc: 'Un experto asignado que conoce tu historial y necesidades específicas.'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Asesoría Legal Preventiva',
      desc: 'Acceso a nuestro equipo legal para revisión de contratos y actos de autoridad.'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Soporte VIP Concierge</h2>
          <p className="text-slate-500 mt-1">Atención personalizada y prioritaria para el éxito de tu empresa.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-gold text-brand-navy px-6 py-3 rounded-2xl shadow-lg shadow-brand-gold/20">
          <Star size={20} className="fill-brand-navy" />
          <span className="text-sm font-bold uppercase tracking-widest">Estatus Platinum</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-brand-navy text-white p-10 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="h-24 w-24 rounded-3xl bg-white/10 flex items-center justify-center text-brand-gold shrink-0 border border-white/10">
            <Headphones size={48} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">¿Cómo podemos apoyarte hoy?</h3>
            <p className="text-slate-400 leading-relaxed max-w-2xl">
              Como usuario de Plan CFO, tienes acceso directo a nuestra línea de emergencia fiscal y a un equipo de especialistas listos para resolver cualquier situación compleja.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
              <button className="bg-brand-gold text-brand-navy px-8 py-4 rounded-2xl font-bold hover:bg-brand-gold/80 transition-all flex items-center gap-2">
                <PhoneCall size={20} />
                Llamada Inmediata
              </button>
              <button className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                <MessageSquare size={20} />
                Chat Prioritario
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {supportFeatures.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-brand-navy transition-all group"
          >
            <div className="h-14 w-14 rounded-2xl bg-slate-50 text-brand-navy flex items-center justify-center mb-6 group-hover:bg-brand-navy group-hover:text-white transition-all">
              {feature.icon}
            </div>
            <h4 className="font-bold text-brand-navy text-lg mb-2">{feature.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scheduled Support */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-bold text-brand-navy mb-8 flex items-center gap-2">
            <Calendar size={24} className="text-brand-gold" />
            Sesiones de Revisión Mensual
          </h3>
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-brand-navy">Revisión de Cierre Mensual</p>
                <p className="text-xs text-slate-400">Próxima sesión disponible: 28 de Junio</p>
              </div>
              <button className="text-brand-navy font-bold text-sm hover:text-brand-gold transition-colors">Agendar</button>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-brand-navy">Auditoría de Cumplimiento</p>
                <p className="text-xs text-slate-400">Sesión trimestral obligatoria</p>
              </div>
              <button className="text-brand-navy font-bold text-sm hover:text-brand-gold transition-colors">Agendar</button>
            </div>
          </div>
        </div>

        {/* Support Stats */}
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 p-8 opacity-10">
            <Zap size={120} />
          </div>
          <h3 className="text-xl font-bold mb-8">Tu Nivel de Servicio (SLA)</h3>
          <div className="space-y-8">
            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-400 uppercase">Disponibilidad del Equipo</span>
                <span className="text-emerald-400">99.9%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-bold text-white">12 min</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Tiempo de Respuesta Promedio</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Satisfacción del Cliente</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
