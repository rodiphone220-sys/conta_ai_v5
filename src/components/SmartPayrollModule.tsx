import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  UserPlus, 
  FileText, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  ShieldCheck,
  Search,
  Filter,
  MoreVertical,
  Download,
  Plus
} from "lucide-react";

export function SmartPayrollModule() {
  const employees = [
    { id: 1, name: 'Ana García', position: 'Desarrollador Senior', salary: 45000, status: 'Active', lastPayment: '2024-05-31' },
    { id: 2, name: 'Carlos Ruiz', position: 'Diseñador UI/UX', salary: 32000, status: 'Active', lastPayment: '2024-05-31' },
    { id: 3, name: 'Elena Torres', position: 'Gerente de Ventas', salary: 38000, status: 'Active', lastPayment: '2024-05-31' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Nómina Inteligente</h2>
          <p className="text-slate-500 mt-1">Gestión automatizada de recibos, timbrado y cálculos de ley.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white text-brand-navy border border-slate-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Download size={18} />
            Reporte IMSS
          </button>
          <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
            <Plus size={18} />
            Nuevo Empleado
          </button>
        </div>
      </div>

      {/* Payroll Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Nómina Mensual</p>
          <p className="text-2xl font-bold text-brand-navy">$115,000</p>
          <p className="text-xs text-slate-500 mt-1">3 Empleados activos</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">ISR Retenido</p>
          <p className="text-2xl font-bold text-rose-600">$18,450</p>
          <p className="text-xs text-slate-500 mt-1">Por enterar al SAT</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Cuotas IMSS/INFONAVIT</p>
          <p className="text-2xl font-bold text-blue-600">$12,200</p>
          <p className="text-xs text-slate-500 mt-1">Carga patronal</p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2">Próximo Pago</p>
          <p className="text-2xl font-bold text-emerald-700">15 Jun</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">Quincena 11</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar empleado..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy text-sm w-64"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-brand-navy border border-slate-200 rounded-xl transition-all">
              <Filter size={18} />
            </button>
          </div>
          <div className="flex gap-4">
            <button className="bg-brand-gold text-brand-navy px-6 py-2 rounded-xl font-bold text-sm hover:bg-brand-gold/80 transition-all">
              Timbrar Nómina Masiva
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Empleado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puesto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Sueldo Bruto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Último Pago</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-brand-navy text-white flex items-center justify-center font-bold">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-bold text-brand-navy">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{emp.position}</td>
                  <td className="px-6 py-4 text-sm font-bold text-brand-navy text-right">
                    {emp.salary.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {emp.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-medium text-slate-500">{emp.lastPayment}</span>
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 size={10} /> Timbrado
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-brand-navy transition-colors">
                        <FileText size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-brand-navy transition-colors">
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

      {/* Compliance Section */}
      <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8">
        <div className="h-20 w-20 rounded-2xl bg-white/10 text-brand-gold flex items-center justify-center shrink-0">
          <ShieldCheck size={40} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-bold text-xl mb-2">Cumplimiento Laboral Garantizado</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Nuestra IA valida que todos tus recibos de nómina cumplan con el complemento 1.2 del SAT y calcula automáticamente las retenciones de ISR y cuotas obrero-patronales del IMSS.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <CheckCircle2 size={14} /> Repse Validado
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <CheckCircle2 size={14} /> Prima de Riesgo Actualizada
          </div>
        </div>
      </div>
    </div>
  );
}
