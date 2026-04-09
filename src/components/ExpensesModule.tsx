import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Wallet, 
  TrendingDown, 
  ArrowDownRight, 
  MoreVertical, 
  Eye, 
  Download,
  Receipt,
  Tag
} from "lucide-react";
import { NewExpenseForm } from "./NewExpenseForm";

export function ExpensesModule() {
  const [isNewExpenseOpen, setIsNewExpenseOpen] = useState(false);
  const [expenses, setExpenses] = useState([
    { id: 1, provider: 'Inmobiliaria RM', rfc: 'IRM900101XYZ', concept: 'Renta Oficina Abril', total: 8500.00, date: '2026-04-09', category: 'Renta', status: 'Pagado' },
    { id: 2, provider: 'CFE', rfc: 'CFE370814QI0', concept: 'Servicio Eléctrico', total: 1200.00, date: '2026-04-08', category: 'Servicios', status: 'Pagado' },
    { id: 3, provider: 'Amazon Mexico', rfc: 'AMA120101GHI', concept: 'Papelería y Oficina', total: 2450.50, date: '2026-04-07', category: 'Insumos', status: 'Pendiente' },
    { id: 4, provider: 'Gasolinera El Sol', rfc: 'GSO850505ABC', concept: 'Combustible', total: 850.00, date: '2026-04-06', category: 'Transporte', status: 'Pagado' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Gastos</h2>
          <p className="text-slate-500 mt-1">Controla tus egresos, clasifica tus gastos y mantén tu balance al día.</p>
        </div>
        
        <button 
          onClick={() => setIsNewExpenseOpen(true)}
          className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20"
        >
          <Plus size={20} />
          Registrar Gasto
        </button>
      </div>

      <NewExpenseForm 
        isOpen={isNewExpenseOpen} 
        onClose={() => setIsNewExpenseOpen(false)}
        onSuccess={(newExpense) => {
          setExpenses([newExpense, ...expenses]);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <TrendingDown size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gasto Total Mes</p>
            <p className="text-xl font-bold text-brand-navy">$13,000.50</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Receipt size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pendientes de Pago</p>
            <p className="text-xl font-bold text-brand-navy">$2,450.50</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Tag size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Categoría Principal</p>
            <p className="text-xl font-bold text-brand-navy">Renta</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por proveedor, concepto o RFC..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Filtros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha / Concepto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Proveedor / Categoría</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{exp.concept}</p>
                    <p className="text-[10px] text-slate-400">{exp.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{exp.provider}</p>
                    <p className="text-[10px] text-slate-400">{exp.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      exp.status === 'Pagado' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {exp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-rose-500">${exp.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Ver Comprobante" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Eye size={16} />
                      </button>
                      <button title="Descargar XML" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Download size={16} />
                      </button>
                      <button title="Más opciones" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <MoreVertical size={16} />
                      </button>
                    </div>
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
