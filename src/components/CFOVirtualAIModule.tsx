import React from "react";
import { motion } from "motion/react";
import { 
  Bot, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Target, 
  PieChart,
  Sparkles,
  BarChart3,
  ShieldCheck
} from "lucide-react";

export function CFOVirtualAIModule() {
  const strategicInsights = [
    {
      id: 1,
      title: 'Optimización de Carga Fiscal',
      desc: 'Basado en tus proyecciones de cierre, podrías reducir tu base gravable un 12% mediante la adquisición estratégica de activos fijos antes de diciembre.',
      impact: 'Ahorro estimado: $145,000 MXN',
      tag: 'Estrategia'
    },
    {
      id: 2,
      title: 'Alerta de Flujo de Efectivo',
      desc: 'Se prevé un déficit de liquidez para la segunda quincena de agosto debido al vencimiento de pagos a proveedores clave.',
      impact: 'Acción: Adelantar cobranza de facturas F-452 y F-458',
      tag: 'Tesorería'
    },
    {
      id: 3,
      title: 'Análisis de Margen por Unidad',
      desc: 'Tu unidad de negocio "Servicios Digitales" ha incrementado su rentabilidad un 8%, superando a la unidad de "Consultoría".',
      impact: 'Recomendación: Reasignar presupuesto de marketing',
      tag: 'Rentabilidad'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">CFO Virtual AI</h2>
          <p className="text-slate-500 mt-1">Tu director financiero inteligente disponible 24/7 para decisiones estratégicas.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-navy text-white px-6 py-3 rounded-2xl shadow-lg shadow-brand-navy/20">
          <Sparkles size={20} className="text-brand-gold" />
          <span className="text-sm font-bold uppercase tracking-widest">Gemini Ultra Activo</span>
        </div>
      </div>

      {/* Main Strategic Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Executive Summary */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Bot size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-14 w-14 rounded-2xl bg-brand-navy text-white flex items-center justify-center shadow-xl">
                <Bot size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-navy">Resumen Ejecutivo Estratégico</h3>
                <p className="text-sm text-slate-400">Análisis generado hace 5 minutos</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-700 leading-relaxed italic">
                "Tu empresa presenta una salud financiera sólida con un margen operativo del 28%. Sin embargo, detecto una concentración de riesgo en el cliente 'Tech Solutions' (40% de tus ingresos). Mi recomendación para este trimestre es diversificar tu cartera y optimizar el ciclo de conversión de efectivo, que actualmente es de 42 días."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Liquidez Proyectada</p>
                <p className="text-xl font-bold text-brand-navy">Excelente</p>
                <div className="h-1 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[90%]" />
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Riesgo Fiscal</p>
                <p className="text-xl font-bold text-brand-navy">Mínimo</p>
                <div className="h-1 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[95%]" />
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Eficiencia de Gasto</p>
                <p className="text-xl font-bold text-brand-navy">Optimizable</p>
                <div className="h-1 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-amber-500 w-[65%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic KPIs */}
        <div className="space-y-6">
          <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] shadow-xl">
            <h4 className="font-bold mb-6 flex items-center gap-2">
              <Target size={20} className="text-brand-gold" />
              Metas del Trimestre
            </h4>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-400">CRECIMIENTO VENTAS</span>
                  <span className="text-brand-gold">75%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-gold w-3/4" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-400">REDUCCIÓN COSTOS</span>
                  <span className="text-brand-gold">40%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-gold w-2/5" />
                </div>
              </div>
            </div>
            <button className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm transition-all">
              Ajustar Objetivos
            </button>
          </div>

          <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100">
            <div className="flex items-center gap-3 mb-4 text-emerald-600">
              <ShieldCheck size={24} />
              <h4 className="font-bold text-emerald-900">Certificación CFO AI</h4>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Tu estructura financiera cumple con los estándares internacionales de transparencia y solvencia.
            </p>
          </div>
        </div>
      </div>

      {/* Strategic Insights List */}
      <div className="space-y-4">
        <h4 className="font-bold text-brand-navy px-2 flex items-center gap-2">
          <Zap size={18} className="text-brand-gold" />
          Insights de Alta Dirección
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {strategicInsights.map((insight) => (
            <motion.div
              key={insight.id}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-brand-navy transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {insight.tag}
                </span>
                <button className="text-slate-300 group-hover:text-brand-navy transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
              <h5 className="font-bold text-brand-navy mb-2">{insight.title}</h5>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{insight.desc}</p>
              <div className="pt-4 border-t border-slate-50">
                <p className="text-[10px] font-bold text-emerald-600 uppercase">{insight.impact}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
