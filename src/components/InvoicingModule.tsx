import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  MoreVertical, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Send,
  Trash2,
  FileDown
} from "lucide-react";
import { NewInvoiceForm } from "./NewInvoiceForm";

export function InvoicingModule() {
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [invoices, setInvoices] = useState([
    { id: 1, folio: 'F-102', client: 'Tech Solutions S.A.', rfc: 'TSO120304XYZ', total: 12000.00, date: '2026-04-09', status: 'Timbrada', type: 'Ingreso' },
    { id: 2, folio: 'F-101', client: 'Servicios Web S.C.', rfc: 'SWE950101ABC', total: 3400.00, date: '2026-04-08', status: 'Timbrada', type: 'Ingreso' },
    { id: 3, folio: 'F-100', client: 'Consultoría Integral', rfc: 'CIN880808123', total: 5000.00, date: '2026-04-07', status: 'Cancelada', type: 'Ingreso' },
    { id: 4, folio: 'F-099', client: 'Retail México', rfc: 'RME101010GHI', total: 8900.00, date: '2026-04-06', status: 'Pendiente', type: 'Ingreso' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Facturación</h2>
          <p className="text-slate-500 mt-1">Gestiona tus CFDI 4.0, emite nuevas facturas y controla tus ingresos.</p>
        </div>
        
        <button 
          onClick={() => setIsNewInvoiceOpen(true)}
          className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20"
        >
          <Plus size={20} />
          Nueva Factura
        </button>
      </div>

      <NewInvoiceForm 
        isOpen={isNewInvoiceOpen} 
        onClose={() => setIsNewInvoiceOpen(false)}
        onSuccess={(newInvoice) => {
          setInvoices([newInvoice, ...invoices]);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Mes</p>
          <h4 className="text-2xl font-bold text-brand-navy">$29,300.00</h4>
          <p className="text-xs text-emerald-500 font-bold mt-2">+12% vs mes anterior</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Timbradas</p>
          <h4 className="text-2xl font-bold text-brand-navy">12</h4>
          <div className="flex items-center gap-1 mt-2">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs text-slate-500">Todo en orden</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Pendientes</p>
          <h4 className="text-2xl font-bold text-brand-navy">3</h4>
          <div className="flex items-center gap-1 mt-2">
            <Clock size={14} className="text-amber-500" />
            <span className="text-xs text-slate-500">Por enviar</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Canceladas</p>
          <h4 className="text-2xl font-bold text-brand-navy">1</h4>
          <div className="flex items-center gap-1 mt-2">
            <AlertCircle size={14} className="text-rose-500" />
            <span className="text-xs text-slate-500">Este mes</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por cliente, RFC o folio..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Filter size={16} />
              Filtros
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <FileDown size={16} />
              Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Folio / Fecha</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cliente / RFC</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{inv.folio}</p>
                    <p className="text-[10px] text-slate-400">{inv.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{inv.client}</p>
                    <p className="text-[10px] text-slate-400">{inv.rfc}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      inv.status === 'Timbrada' ? 'bg-emerald-100 text-emerald-700' : 
                      inv.status === 'Cancelada' ? 'bg-rose-100 text-rose-700' : 
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">${inv.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Ver" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Eye size={16} />
                      </button>
                      <button title="Descargar PDF/XML" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Download size={16} />
                      </button>
                      <button title="Enviar por correo" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Send size={16} />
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
