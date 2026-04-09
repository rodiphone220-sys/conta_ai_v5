import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeftRight,
  DollarSign,
  Calendar,
  Building2,
  FileText,
  Search,
  Check
} from "lucide-react";

interface ManualReconciliationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ManualReconciliationModal({ isOpen, onClose }: ManualReconciliationModalProps) {
  const [step, setStep] = useState<'selection' | 'success'>('selection');

  const bankTransactions = [
    { id: 1, date: '2026-04-08', desc: 'DEPÓSITO SPEI RECIBIDO', amount: 15000.00, type: 'income' },
    { id: 2, date: '2026-04-07', desc: 'PAGO SERVICIOS ONLINE', amount: -1200.00, type: 'expense' },
  ];

  const fiscalDocuments = [
    { id: 1, folio: 'F-1024', client: 'Tech Solutions S.A.', amount: 15000.00, date: '2026-04-08' },
    { id: 2, folio: 'E-552', provider: 'CFE', amount: 1200.00, date: '2026-04-07' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-5xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col"
          >
            <div className="bg-brand-navy p-6 text-white relative">
              <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-xl">
                  <ArrowLeftRight size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Conciliación Manual</h3>
                  <p className="text-blue-400 text-xs font-bold tracking-wider uppercase">Vinculación Bancaria vs Fiscal</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden p-8">
              {step === 'selection' ? (
                <div className="h-full flex flex-col gap-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 overflow-hidden">
                    {/* Bank Side */}
                    <div className="flex flex-col gap-4 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-brand-navy flex items-center gap-2">
                          <Building2 size={18} className="text-slate-400" />
                          Movimientos Bancarios
                        </h4>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Abril 2026</span>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                        {bankTransactions.map((tx) => (
                          <div key={tx.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-brand-navy/20 cursor-pointer transition-all group relative">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-xs font-bold text-brand-navy">{tx.desc}</p>
                                <p className="text-[10px] text-slate-400">{tx.date}</p>
                              </div>
                              <p className={`text-sm font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {tx.type === 'income' ? '+' : ''}{tx.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                              </p>
                            </div>
                            <div className="absolute inset-0 bg-brand-navy/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity flex items-center justify-center">
                              <Check size={20} className="text-brand-navy" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Fiscal Side */}
                    <div className="flex flex-col gap-4 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-brand-navy flex items-center gap-2">
                          <FileText size={18} className="text-slate-400" />
                          Facturas (CFDI)
                        </h4>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sin Conciliar</span>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                        {fiscalDocuments.map((doc) => (
                          <div key={doc.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-brand-navy/20 cursor-pointer transition-all group relative">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-xs font-bold text-brand-navy">{doc.client || doc.provider}</p>
                                <p className="text-[10px] text-slate-400">Folio: {doc.folio} • {doc.date}</p>
                              </div>
                              <p className="text-sm font-bold text-brand-navy">
                                ${doc.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                              </p>
                            </div>
                            <div className="absolute inset-0 bg-brand-navy/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity flex items-center justify-center">
                              <Check size={20} className="text-brand-navy" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white p-6 rounded-3xl flex items-center justify-between shadow-xl">
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-[10px] text-white/50 uppercase font-bold">Seleccionado</p>
                        <p className="text-lg font-bold">$15,000.00</p>
                      </div>
                      <ArrowRight className="text-brand-gold" />
                      <div>
                        <p className="text-[10px] text-white/50 uppercase font-bold">Vincular con</p>
                        <p className="text-lg font-bold">F-1024</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setStep('success')}
                      className="bg-brand-gold text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-yellow-500 transition-all shadow-lg shadow-brand-gold/20"
                    >
                      Conciliar Movimiento
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-brand-navy">¡Conciliación Exitosa!</h3>
                    <p className="text-slate-500 mt-2">El movimiento bancario ha sido vinculado correctamente con su comprobante fiscal.</p>
                  </div>
                  <button onClick={() => setStep('selection')} className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all">
                    Continuar Conciliando
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
