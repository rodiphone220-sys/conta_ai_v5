import React from "react";
import { motion } from "motion/react";
import { 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowRightLeft, 
  DollarSign, 
  FileText,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Zap
} from "lucide-react";

export function AutoReconciliationModule() {
  const matches = [
    {
      id: 1,
      date: '2024-05-15',
      bankDesc: 'DEPÓSITO SPEI RECIBIDO - TECH SOLUTIONS',
      bankAmount: 12500.00,
      xmlDoc: 'F-1024',
      xmlAmount: 12500.00,
      confidence: 100,
      status: 'matched'
    },
    {
      id: 2,
      date: '2024-05-14',
      bankDesc: 'PAGO SERVICIOS CLOUD AMAZON',
      bankAmount: -3450.20,
      xmlDoc: 'UUID: 4a5b...9c2d',
      xmlAmount: -3450.20,
      confidence: 98,
      status: 'matched'
    },
    {
      id: 3,
      date: '2024-05-12',
      bankDesc: 'TRANSFERENCIA RECIBIDA - CLIENTE VARIOS',
      bankAmount: 5000.00,
      xmlDoc: 'Sin vincular',
      xmlAmount: 0,
      confidence: 0,
      status: 'pending'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Conciliación Automática IA</h2>
          <p className="text-slate-500 mt-1">Vinculación inteligente entre estados de cuenta y facturas (XML).</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Efectividad IA</p>
            <p className="text-lg font-bold text-brand-navy">94.8%</p>
          </div>
          <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
            <RefreshCw size={18} />
            Sincronizar Bancos
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Conciliado</span>
          </div>
          <p className="text-2xl font-bold text-brand-navy">$1,240,500</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">852 transacciones</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pendiente</span>
          </div>
          <p className="text-2xl font-bold text-brand-navy">$45,200</p>
          <p className="text-xs text-amber-600 font-bold mt-1">12 transacciones</p>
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
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Auto-Match</span>
            </div>
            <p className="text-2xl font-bold text-white">742</p>
            <p className="text-xs text-brand-gold font-bold mt-1">Vinculados por IA hoy</p>
          </div>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar transacción..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy text-sm w-64"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-brand-navy border border-slate-200 rounded-xl transition-all">
              <Filter size={18} />
            </button>
          </div>
          <div className="flex p-1 bg-slate-100 rounded-xl">
            <button className="px-4 py-1.5 rounded-lg text-xs font-bold bg-white text-brand-navy shadow-sm">Todos</button>
            <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:text-brand-navy">Pendientes</button>
            <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:text-brand-navy">Conciliados</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Descripción Bancaria</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Monto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Vínculo XML</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Confianza IA</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {matches.map((match) => (
                <tr key={match.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-slate-500">{match.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${match.bankAmount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {match.bankAmount > 0 ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <span className="text-sm font-bold text-brand-navy truncate max-w-[200px]">{match.bankDesc}</span>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold text-right ${match.bankAmount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {match.bankAmount > 0 ? '+' : ''}{match.bankAmount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center">
                      {match.status === 'matched' ? (
                        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold">
                          <FileText size={12} />
                          {match.xmlDoc}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-400 rounded-full text-[10px] font-bold italic">
                          <AlertCircle size={12} />
                          Sin vínculo
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all ${match.confidence > 90 ? 'bg-emerald-500' : match.confidence > 0 ? 'bg-amber-500' : 'bg-slate-200'}`} 
                          style={{ width: `${match.confidence}%` }} 
                        />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{match.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {match.status === 'matched' ? (
                      <button className="text-slate-400 hover:text-brand-navy transition-colors">
                        <RefreshCw size={16} />
                      </button>
                    ) : (
                      <button className="bg-brand-navy text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all">
                        Vincular
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
