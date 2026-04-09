import React from "react";
import { motion } from "motion/react";
import { 
  Calendar, 
  Video, 
  Clock, 
  Users, 
  CheckCircle2, 
  ChevronRight, 
  Plus, 
  MessageSquare, 
  FileText,
  Star,
  ExternalLink,
  Target,
  Zap,
  ArrowRight
} from "lucide-react";

export function StrategicSessionsModule() {
  const upcomingSessions = [
    { 
      id: 1, 
      title: 'Planeación Fiscal Q3', 
      expert: 'Lic. Roberto Méndez', 
      date: '2024-07-15', 
      time: '10:00 AM', 
      type: 'Video Call',
      status: 'Confirmed'
    },
    { 
      id: 2, 
      title: 'Auditoría de Nómina', 
      expert: 'C.P. Elena Torres', 
      date: '2024-07-22', 
      time: '12:30 PM', 
      type: 'Video Call',
      status: 'Pending'
    },
  ];

  const history = [
    { date: '2024-06-10', title: 'Estrategia RESICO vs General', expert: 'Lic. Roberto Méndez', rating: 5 },
    { date: '2024-05-15', title: 'Optimización de Deducciones', expert: 'C.P. Elena Torres', rating: 5 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Sesiones Estratégicas</h2>
          <p className="text-slate-500 mt-1">Asesoría 1 a 1 con expertos para potenciar tu crecimiento fiscal y financiero.</p>
        </div>
        <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
          <Plus size={18} />
          Agendar Nueva Sesión
        </button>
      </div>

      {/* Featured Session / Next Session */}
      <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="h-24 w-24 rounded-[2rem] bg-brand-gold flex flex-col items-center justify-center text-brand-navy shrink-0 shadow-2xl">
            <span className="text-xs font-bold uppercase">JUL</span>
            <span className="text-3xl font-bold">15</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded border border-emerald-500/30">Confirmada</span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Próxima Sesión</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Planeación Fiscal Trimestral (Q3)</h3>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-brand-gold" />
                <span>Experto: Lic. Roberto Méndez</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-brand-gold" />
                <span>10:00 AM (30 min)</span>
              </div>
              <div className="flex items-center gap-2">
                <Video size={16} className="text-brand-gold" />
                <span>Google Meet</span>
              </div>
            </div>
          </div>
          <button className="bg-white text-brand-navy px-8 py-4 rounded-2xl font-bold hover:bg-brand-gold transition-all flex items-center gap-2 whitespace-nowrap">
            <Video size={20} />
            Unirse a la Sesión
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Sessions List */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="font-bold text-brand-navy px-2">Calendario de Sesiones</h4>
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-brand-navy transition-all group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-slate-50 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-colors">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-brand-navy">{session.title}</h5>
                      <p className="text-xs text-slate-500">{session.expert} • {session.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                      session.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {session.status}
                    </span>
                    <button className="p-2 text-slate-400 hover:text-brand-navy transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Expert Directory Preview */}
          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Target size={120} />
            </div>
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-2">¿Buscas un especialista?</h4>
              <p className="text-slate-400 text-sm mb-6">Contamos con expertos en Defensa Fiscal, Comercio Exterior y Estrategia Corporativa.</p>
              <div className="flex -space-x-4 mb-6">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/expert${i}/100/100`} className="h-12 w-12 rounded-full border-4 border-slate-900" alt="Expert" />
                ))}
                <div className="h-12 w-12 rounded-full border-4 border-slate-900 bg-brand-gold text-brand-navy flex items-center justify-center font-bold text-xs">+12</div>
              </div>
              <button className="text-brand-gold font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                Ver Directorio de Expertos <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* History & Resources */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-brand-navy mb-6">Sesiones Pasadas</h4>
            <div className="space-y-6">
              {history.map((item, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="h-10 w-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-brand-navy group-hover:text-brand-gold transition-colors">{item.title}</h5>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{item.date} • {item.expert}</p>
                    <div className="flex gap-0.5 mt-2">
                      {[...Array(item.rating)].map((_, i) => <Star key={i} size={10} className="fill-brand-gold text-brand-gold" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-slate-50 text-brand-navy rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">Ver Historial Completo</button>
          </div>

          <div className="bg-brand-gold/10 p-8 rounded-3xl border border-brand-gold/20">
            <div className="flex items-center gap-3 mb-4 text-brand-navy">
              <Zap size={24} className="text-brand-gold" />
              <h4 className="font-bold">Recursos Post-Sesión</h4>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-brand-gold/10 cursor-pointer hover:shadow-md transition-all">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-brand-navy" />
                  <span className="text-xs font-bold text-brand-navy">Minuta de Acuerdos</span>
                </div>
                <ExternalLink size={14} className="text-slate-400" />
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-brand-gold/10 cursor-pointer hover:shadow-md transition-all">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-brand-navy" />
                  <span className="text-xs font-bold text-brand-navy">Chat de Seguimiento</span>
                </div>
                <ExternalLink size={14} className="text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
