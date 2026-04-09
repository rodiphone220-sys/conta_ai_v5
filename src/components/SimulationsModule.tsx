import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Target, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Zap, 
  ArrowRight, 
  RefreshCw, 
  Plus, 
  Minus,
  PieChart,
  BarChart3,
  AlertCircle
} from "lucide-react";

export function SimulationsModule() {
  const [hiringCount, setHiringCount] = useState(2);
  const [marketingSpend, setMarketingSpend] = useState(25000);
  
  const baseRevenue = 1250000;
  const baseExpenses = 850000;
  
  const simulatedRevenue = baseRevenue + (marketingSpend * 4.5);
  const simulatedExpenses = baseExpenses + (hiringCount * 35000) + marketingSpend;
  const simulatedProfit = simulatedRevenue - simulatedExpenses;
  const baseProfit = baseRevenue - baseExpenses;
  const profitChange = ((simulatedProfit - baseProfit) / baseProfit) * 100;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Simulador de Escenarios</h2>
          <p className="text-slate-500 mt-1">Proyecta el impacto de tus decisiones antes de tomarlas.</p>
        </div>
        <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
          <RefreshCw size={18} />
          Reiniciar Simulación
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="font-bold text-brand-navy mb-8 flex items-center gap-2">
              <Zap size={20} className="text-brand-gold" />
              Variables de Control
            </h3>
            
            <div className="space-y-8">
              {/* Hiring Control */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                    <Users size={16} /> Nuevas Contrataciones
                  </label>
                  <span className="text-lg font-bold text-brand-navy">{hiringCount}</span>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setHiringCount(Math.max(0, hiringCount - 1))}
                    className="h-10 w-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all"
                  >
                    <Minus size={18} />
                  </button>
                  <input 
                    type="range" 
                    min="0" 
                    max="20" 
                    value={hiringCount}
                    onChange={(e) => setHiringCount(parseInt(e.target.value))}
                    className="flex-1 accent-brand-navy"
                  />
                  <button 
                    onClick={() => setHiringCount(Math.min(20, hiringCount + 1))}
                    className="h-10 w-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Costo est. por persona: $35,000/mes</p>
              </div>

              {/* Marketing Control */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                    <TrendingUp size={16} /> Inversión Marketing
                  </label>
                  <span className="text-lg font-bold text-brand-navy">${marketingSpend.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="200000" 
                  step="5000"
                  value={marketingSpend}
                  onChange={(e) => setMarketingSpend(parseInt(e.target.value))}
                  className="w-full accent-brand-navy"
                />
                <p className="text-[10px] text-slate-400 font-bold uppercase">Retorno est. (ROAS): 4.5x</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] shadow-xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <AlertCircle size={20} className="text-brand-gold" />
              Nota de la IA
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Esta simulación asume condiciones de mercado estables y un ROAS constante. Considera que a mayor inversión en marketing, el costo por adquisición (CPA) tiende a subir."
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-brand-navy mb-8">Impacto Financiero Proyectado</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Utilidad Mensual Actual</p>
                <p className="text-3xl font-bold text-slate-400">${baseProfit.toLocaleString()}</p>
              </div>
              <div className="p-6 rounded-3xl bg-brand-navy text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Target size={60} />
                </div>
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">Utilidad Mensual Proyectada</p>
                <p className="text-3xl font-bold text-brand-gold">${simulatedProfit.toLocaleString()}</p>
                <div className={`mt-2 flex items-center gap-1 text-xs font-bold ${profitChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {profitChange >= 0 ? <TrendingUp size={14} /> : <TrendingUp size={14} className="rotate-180" />}
                  {profitChange.toFixed(1)}% vs actual
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-500">Ingresos</span>
                  <span className="text-brand-navy">${simulatedRevenue.toLocaleString()}</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-500">Gastos Operativos</span>
                  <span className="text-brand-navy">${simulatedExpenses.toLocaleString()}</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(simulatedExpenses / simulatedRevenue) * 100}%` }}
                    className="h-full bg-rose-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4 text-brand-navy">
                <PieChart size={24} />
                <h4 className="font-bold">Margen Neto</h4>
              </div>
              <p className="text-3xl font-bold text-brand-navy">
                {((simulatedProfit / simulatedRevenue) * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-slate-400 mt-1">Eficiencia operativa proyectada</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4 text-brand-navy">
                <BarChart3 size={24} />
                <h4 className="font-bold">Punto de Equilibrio</h4>
              </div>
              <p className="text-3xl font-bold text-brand-navy">
                ${(simulatedExpenses * 1.2).toLocaleString()}
              </p>
              <p className="text-xs text-slate-400 mt-1">Ventas mínimas de seguridad</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
