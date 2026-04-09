import React from "react";
import { motion } from "motion/react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  PieChart, 
  BarChart3, 
  ArrowRight,
  Target,
  Zap,
  ChevronRight
} from "lucide-react";

export function ProfitabilityModule() {
  const topClients = [
    { name: 'Tech Solutions SA', revenue: 450000, margin: 32, trend: 'up' },
    { name: 'Global Retail Corp', revenue: 320000, margin: 28, trend: 'up' },
    { name: 'Servicios Logísticos', revenue: 280000, margin: 15, trend: 'down' },
  ];

  const topProducts = [
    { name: 'Consultoría Estratégica', revenue: 600000, margin: 45 },
    { name: 'Soporte Técnico Anual', revenue: 250000, margin: 30 },
    { name: 'Licencias Software', revenue: 180000, margin: 12 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Análisis de Rentabilidad</h2>
          <p className="text-slate-500 mt-1">Visualiza el rendimiento real de tu negocio por cliente y producto.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Margen Neto Promedio</p>
            <p className="text-xl font-bold text-emerald-600">24.5%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <DollarSign size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Utilidad Bruta</span>
          </div>
          <p className="text-2xl font-bold text-brand-navy">$845,200</p>
          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 font-bold">
            <TrendingUp size={14} /> +12% vs mes ant.
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Target size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">ROI de Operación</span>
          </div>
          <p className="text-2xl font-bold text-brand-navy">3.2x</p>
          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 font-bold">
            <TrendingUp size={14} /> Eficiencia alta
          </div>
        </div>
        <div className="bg-brand-navy text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap size={60} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center">
                <Zap size={20} />
              </div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Punto de Equilibrio</span>
            </div>
            <p className="text-2xl font-bold text-white">$125,000</p>
            <p className="text-xs text-brand-gold font-bold mt-1">Ventas mínimas requeridas</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Clients Profitability */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              <Users size={20} className="text-brand-gold" />
              Rentabilidad por Cliente
            </h3>
            <button className="text-xs font-bold text-brand-navy hover:text-brand-gold transition-colors">Ver Todos</button>
          </div>
          <div className="space-y-6">
            {topClients.map((client, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-navy transition-all group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center font-bold text-brand-navy shadow-sm">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-brand-navy">{client.name}</p>
                    <p className="text-xs text-slate-400">Ventas: {client.revenue.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${client.margin > 20 ? 'text-emerald-600' : 'text-amber-600'}`}>{client.margin}% Margen</p>
                  <div className="flex items-center justify-end gap-1">
                    {client.trend === 'up' ? <TrendingUp size={12} className="text-emerald-500" /> : <TrendingDown size={12} className="text-rose-500" />}
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Tendencia</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Products Profitability */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              <PieChart size={20} className="text-brand-gold" />
              Margen por Producto/Servicio
            </h3>
            <button className="text-xs font-bold text-brand-navy hover:text-brand-gold transition-colors">Analizar Mix</button>
          </div>
          <div className="space-y-8">
            {topProducts.map((product, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-brand-navy">{product.name}</span>
                  <span className="font-bold text-slate-500">{product.margin}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${product.margin * 2}%` }}
                    transition={{ delay: i * 0.2, duration: 1 }}
                    className={`h-full rounded-full ${
                      product.margin > 40 ? 'bg-emerald-500' : 
                      product.margin > 20 ? 'bg-brand-navy' : 'bg-amber-500'
                    }`}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  Contribución: {product.revenue.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strategic Insight */}
      <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100 flex flex-col md:flex-row items-center gap-8">
        <div className="h-20 w-20 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xl shadow-emerald-500/20">
          <BarChart3 size={40} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-bold text-emerald-900 text-xl">Insight de Optimización</h4>
          <p className="text-emerald-700 mt-2 leading-relaxed">
            Tu cliente "Servicios Logísticos" tiene un margen bajo (15%) debido a altos costos operativos. Recomendamos ajustar la tarifa un 5% o automatizar sus procesos para recuperar rentabilidad.
          </p>
        </div>
        <button className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 whitespace-nowrap">
          Aplicar Estrategia <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
