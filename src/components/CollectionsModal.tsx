import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  DollarSign,
  Calendar,
  Building2
} from "lucide-react";

interface CollectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CollectionsModal({ isOpen, onClose }: CollectionsModalProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'received'>('pending');

  const pendingCollections = [
    { id: 1, client: 'Tech Solutions S.A.', amount: 15000.00, dueDate: '2026-04-15', status: 'Por Vencer', invoice: 'F-1024' },
    { id: 2, client: 'Global Logistics', amount: 8400.00, dueDate: '2026-04-05', status: 'Vencida', invoice: 'F-1018' },
    { id: 3, client: 'Marketing Digital MX', amount: 12000.00, dueDate: '2026-04-20', status: 'Por Vencer', invoice: 'F-1025' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col"
          >
            <div className="bg-brand-navy p-6 text-white relative">
              <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-emerald-500 p-2 rounded-xl">
                  <Wallet size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Módulo de Cobranza</h3>
                  <p className="text-emerald-400 text-xs font-bold tracking-wider uppercase">Gestión de Cuentas por Cobrar</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-white/60 uppercase font-bold mb-1">Total Pendiente</p>
                  <p className="text-xl font-bold text-white">$35,400.00</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-white/60 uppercase font-bold mb-1">Vencido</p>
                  <p className="text-xl font-bold text-rose-400">$8,400.00</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-white/60 uppercase font-bold mb-1">Cobrado Mes</p>
                  <p className="text-xl font-bold text-emerald-400">$124,000.00</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button 
                    onClick={() => setActiveTab('pending')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'pending' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'}`}
                  >
                    Pendientes
                  </button>
                  <button 
                    onClick={() => setActiveTab('received')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'received' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'}`}
                  >
                    Recibidos
                  </button>
                </div>
                <div className="relative flex-1 max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Buscar cliente o factura..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-brand-navy" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {pendingCollections.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-100 p-4 rounded-2xl hover:border-brand-navy/20 hover:shadow-md transition-all group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${item.status === 'Vencida' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500'}`}>
                          <Clock size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-brand-navy">{item.client}</p>
                          <p className="text-[10px] text-slate-400">Factura: {item.invoice} • Vence: {item.dueDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-brand-navy">${item.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                        <span className={`text-[10px] font-bold uppercase ${item.status === 'Vencida' ? 'text-rose-500' : 'text-emerald-500'}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold border border-slate-200 text-slate-600 hover:bg-slate-50">Enviar Recordatorio</button>
                      <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-brand-navy text-white hover:bg-slate-800">Registrar Pago</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
