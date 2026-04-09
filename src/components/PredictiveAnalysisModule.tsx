import React from "react";
import { motion } from "motion/react";
import { 
  LineChart, 
  TrendingUp, 
  Bot, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  Zap,
  Sparkles,
  ChevronRight,
  Target,
  Activity
} from "lucide-react";

export function PredictiveAnalysisModule() {
  const projections = [
    { month: 'Jul', actual: 120000, projected: 125000 },
    { month: 'Ago', actual: 135000, projected: 140000 },
    { month: 'Sep', actual: 0, projected: 155000 },
    { month: 'Oct', actual: 0, projected: 168000 },
    { month: 'Nov', actual: 0, projected: 185000 },
    { month: 'Dic', actual: 0, projected: 210000 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Análisis Predictivo IA</h2>
          <p className="text-slate-500 mt-1">Proyecciones financieras y detección de tendencias con Gemini Pro.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-gold/10 border border-brand-gold/20 px-6 py-3 rounded-2xl">
          <Sparkles size={20} className="text-brand-gold" />
          <span className="text-sm font-bold text-brand-navy uppercase tracking-widest">IA Predictiva Activa</span>
        </div>
      </div>

      {/* Main Prediction Chart Area */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-brand-navy">Proyección de Ingresos (Próximos 6 meses)</h3>
            <p className="text-sm text-slate-400">Basado en tu histórico de los últimos 24 meses.</p>
          </div>
          <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-1.5"><div className="h-2 w-2 bg-slate-200 rounded-full" /> Real</div>
            <div className="flex items-center gap-1.5"><div className="h-2 w-2 bg-brand-navy rounded-full" /> Proyectado</div>
          </div>
        </div>

        <div className="h-64 flex items-end justify-between gap-4 px-4 relative">
          {/* Grid Lines */}
          <div className="absolute inset-x-0 top-0 h-px bg-slate-100" />
          <div className="absolute inset-x-0 top-1/4 h-px bg-slate-100" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-slate-100" />
          <div className="absolute inset-x-0 top-3/4 h-px bg-slate-100" />

          {projections.map((p, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 relative z-10">
              <div className="w-full flex gap-1 items-end h-48">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${(p.actual / 210000) * 100}%` }}
                  className="flex-1 bg-slate-100 rounded-t-lg"
                />
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${(p.projected / 210000) * 100}%` }}
                  className="flex-1 bg-brand-navy rounded-t-lg relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-navy text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${p.projected.toLocaleString()}
                  </div>
                </motion.div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">{p.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insights */}
        <div className="lg:col-span-2 bg-brand-navy text-white p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-xl bg-brand-gold flex items-center justify-center text-brand-navy">
                <Bot size={28} />
              </div>
              <h3 className="text-xl font-bold">Insights Predictivos de Gemini</h3>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <TrendingUp size={18} />
                </div>
                <p className="text-sm leading-relaxed">
                  Se detecta un crecimiento estacional del <span className="text-brand-gold font-bold">18%</span> para el Q4. Recomendamos preparar una reserva de flujo para cubrir el aumento proporcional en el pago de impuestos de fin de año.
                </p>
              </div>
              <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="h-8 w-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Activity size={18} />
                </div>
                <p className="text-sm leading-relaxed">
                  Tu "Churn Rate" de clientes ha bajado un <span className="text-brand-gold font-bold">5%</span>. Si mantienes esta retención, tu ingreso recurrente anual (ARR) superará los <span className="text-brand-gold font-bold">$1.8M</span> en 2025.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Confianza del Modelo</p>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full border-4 border-brand-gold flex items-center justify-center text-brand-navy font-bold text-xl">92%</div>
              <div>
                <p className="font-bold text-brand-navy">Alta Precisión</p>
                <p className="text-xs text-slate-400">Basado en 2,450 datos</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Detección de Anomalías</p>
            <div className="flex items-center gap-3 text-emerald-600 font-bold">
              <Zap size={20} />
              <span>Sin anomalías críticas</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Tus gastos operativos están dentro del rango esperado.</p>
          </div>

          <button className="w-full py-4 bg-brand-gold text-brand-navy rounded-2xl font-bold hover:bg-brand-gold/80 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-gold/20">
            <Target size={20} />
            Generar Simulación de Escenario
          </button>
        </div>
      </div>
    </div>
  );
}
