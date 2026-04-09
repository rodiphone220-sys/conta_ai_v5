import React from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  FileCheck,
  Building2,
  ExternalLink,
  History,
  MoreVertical,
  Download
} from "lucide-react";

export function ProviderValidationModule() {
  const providers = [
    {
      id: 1,
      name: 'OPERADORA LOGÍSTICA DEL NORTE S.A.',
      rfc: 'OLN120505ABC',
      status: 'valid',
      lco: 'Vigente',
      list69b: 'No Listado',
      lastCheck: '2024-05-15',
      risk: 'low'
    },
    {
      id: 2,
      name: 'SERVICIOS INTEGRALES DE LIMPIEZA',
      rfc: 'SIL950101XYZ',
      status: 'warning',
      lco: 'Vigente',
      list69b: 'Presunto (Art. 69-B)',
      lastCheck: '2024-05-14',
      risk: 'high'
    },
    {
      id: 3,
      name: 'PAPELERÍA Y SUMINISTROS MX',
      rfc: 'PSM150808GHI',
      status: 'valid',
      lco: 'Vigente',
      list69b: 'No Listado',
      lastCheck: '2024-05-12',
      risk: 'low'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Validación de Proveedores (EFOS/EDOS)</h2>
          <p className="text-slate-500 mt-1">Monitoreo automático de la lista negra del SAT (Art. 69-B) y estatus LCO.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Última Actualización SAT</p>
            <p className="text-sm font-bold text-brand-navy">Hoy, 08:30 AM</p>
          </div>
          <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
            <Search size={18} />
            Validar RFC Masivo
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Proveedores</p>
          <p className="text-2xl font-bold text-brand-navy">124</p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2">Válidos (LCO)</p>
          <p className="text-2xl font-bold text-emerald-700">122</p>
        </div>
        <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
          <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest mb-2">En Lista 69-B</p>
          <p className="text-2xl font-bold text-rose-700">2</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">Riesgo Medio/Alto</p>
          <p className="text-2xl font-bold text-amber-700">5</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar por nombre o RFC..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy text-sm w-64"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-brand-navy border border-slate-200 rounded-xl transition-all">
              <Filter size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 text-brand-navy font-bold text-sm hover:text-brand-gold transition-colors">
            <Download size={18} />
            Exportar Reporte de Cumplimiento
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Proveedor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">RFC</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estatus LCO</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Lista 69-B</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Riesgo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {providers.map((provider) => (
                <tr key={provider.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brand-navy">{provider.name}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1">
                          <History size={10} /> Validado: {provider.lastCheck}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">{provider.rfc}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold">
                        <CheckCircle2 size={12} />
                        {provider.lco}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {provider.list69b === 'No Listado' ? (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold">
                          <ShieldCheck size={12} />
                          Limpio
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-[10px] font-bold">
                          <ShieldAlert size={12} />
                          {provider.list69b}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${
                        provider.risk === 'low' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        <div className={`h-1.5 w-1.5 rounded-full ${provider.risk === 'low' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {provider.risk === 'low' ? 'Bajo' : 'Crítico'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-brand-navy transition-colors">
                        <ExternalLink size={16} />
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

      {/* Alert Section */}
      <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100 flex flex-col md:flex-row items-center gap-6">
        <div className="h-16 w-16 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-rose-500/20">
          <ShieldAlert size={32} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-bold text-rose-900 text-lg">Atención: Proveedores en Lista 69-B</h4>
          <p className="text-rose-700">Se han detectado facturas de proveedores listados como EFOS. Esto puede invalidar tus deducciones y generar multas.</p>
        </div>
        <button className="bg-rose-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-rose-700 transition-all whitespace-nowrap">
          Ver Detalles de Riesgo
        </button>
      </div>
    </div>
  );
}
