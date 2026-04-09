import React from "react";
import { motion } from "motion/react";
import { 
  ShieldAlert, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Search,
  Bot,
  ArrowRight,
  FileWarning,
  Activity
} from "lucide-react";

export function AuditAIModule() {
  const risks = [
    {
      id: 1,
      type: 'critical',
      title: 'Discrepancia en Ingresos',
      desc: 'Se detectaron depósitos bancarios por $45,000 que no cuentan con un CFDI de ingreso vinculado.',
      impact: 'Riesgo de determinación presuntiva por el SAT.',
      action: 'Generar Factura Global'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Gastos sin XML',
      desc: '8 transacciones de salida (aprox. $12,400) no tienen un XML de gasto asociado en la Bóveda.',
      impact: 'No deducibles para ISR/IVA.',
      action: 'Solicitar Facturas'
    },
    {
      id: 3,
      type: 'info',
      title: 'Diferencia en Retenciones',
      desc: 'El cálculo de retenciones de ISR en nómina difiere por $120 vs el visor del SAT.',
      impact: 'Posible requerimiento de aclaración.',
      action: 'Revisar Nómina'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Auditoría Preventiva IA</h2>
          <p className="text-slate-500 mt-1">Análisis en tiempo real de tu situación fiscal vs los algoritmos del SAT.</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 px-6 py-3 rounded-2xl">
          <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Salud Fiscal</p>
            <p className="text-lg font-bold text-emerald-900">92/100 - Óptima</p>
          </div>
        </div>
      </div>

      {/* AI Insights Banner */}
      <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="h-20 w-20 rounded-2xl bg-brand-gold flex items-center justify-center text-brand-navy shrink-0 shadow-2xl">
            <Bot size={40} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Resumen de Auditoría Gemini AI</h3>
            <p className="text-slate-300 leading-relaxed">
              "He analizado tus últimos 3 meses de operación. Tu cumplimiento es alto, pero detecto una tendencia de gastos en fin de semana que el SAT podría cuestionar como 'no estrictamente indispensables'. Recomiendo fortalecer la justificación de estos conceptos."
            </p>
          </div>
          <button className="bg-white text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-brand-gold transition-all whitespace-nowrap">
            Ver Informe Detallado
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="font-bold text-brand-navy flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-500" />
              Riesgos y Discrepancias Detectadas
            </h4>
            <span className="text-xs font-bold text-slate-400 uppercase">{risks.length} Alertas</span>
          </div>
          
          {risks.map((risk, i) => (
            <motion.div
              key={risk.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-3xl border transition-all hover:shadow-md ${
                risk.type === 'critical' ? 'bg-rose-50 border-rose-100' : 
                risk.type === 'warning' ? 'bg-amber-50 border-amber-100' : 'bg-blue-50 border-blue-100'
              }`}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  risk.type === 'critical' ? 'bg-rose-500 text-white' : 
                  risk.type === 'warning' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {risk.type === 'critical' ? <ShieldAlert size={24} /> : 
                   risk.type === 'warning' ? <AlertTriangle size={24} /> : <Activity size={24} />}
                </div>
                <div className="flex-1">
                  <h5 className={`font-bold ${
                    risk.type === 'critical' ? 'text-rose-900' : 
                    risk.type === 'warning' ? 'text-amber-900' : 'text-blue-900'
                  }`}>{risk.title}</h5>
                  <p className="text-sm mt-1 text-slate-600">{risk.desc}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      <FileWarning size={12} />
                      Impacto: <span className="text-slate-600">{risk.impact}</span>
                    </div>
                  </div>
                </div>
                <button className={`px-6 py-2 rounded-xl font-bold text-xs transition-all self-center whitespace-nowrap ${
                  risk.type === 'critical' ? 'bg-rose-600 text-white hover:bg-rose-700' : 
                  risk.type === 'warning' ? 'bg-amber-600 text-white hover:bg-amber-700' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}>
                  {risk.action}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats & Charts */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-brand-navy mb-6">Comparativa SAT vs Bancos</h4>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-400 uppercase">Ingresos SAT (XML)</span>
                  <span className="text-brand-navy">$1,240,500</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-navy w-[85%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-400 uppercase">Depósitos Bancarios</span>
                  <span className="text-brand-navy">$1,285,500</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-gold w-[88%]" />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-rose-500 font-bold">
                  <AlertTriangle size={16} />
                  <span className="text-sm">Diferencia: $45,000</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Esta diferencia debe ser justificada o facturada.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
            <h4 className="font-bold text-emerald-900 mb-2">Opinión de Cumplimiento</h4>
            <div className="flex items-center gap-3 text-emerald-600">
              <CheckCircle2 size={24} />
              <span className="text-lg font-bold uppercase tracking-widest">Positiva</span>
            </div>
            <p className="text-xs text-emerald-700 mt-4 leading-relaxed">
              Tu RFC no presenta créditos fiscales exigibles ni omisiones en declaraciones al día de hoy.
            </p>
            <button className="w-full mt-6 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all">
              Descargar Constancia
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
