import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  ShieldCheck, 
  Wifi, 
  User, 
  Hash, 
  Briefcase, 
  DollarSign, 
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileCheck
} from "lucide-react";

interface NewInvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (invoice: any) => void;
}

export function NewInvoiceForm({ isOpen, onClose, onSuccess }: NewInvoiceFormProps) {
  const [isStamping, setIsStamping] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');

  const handleStamp = () => {
    setIsStamping(true);
    // Simulate SAT stamping process
    setTimeout(() => {
      setIsStamping(false);
      setStep('success');
      onSuccess({
        id: Date.now(),
        folio: 'A-2026-001',
        client: 'CLIENTE VIP MÉXICO S.A.',
        rfc: 'CVM123456789',
        total: 29000.00,
        date: new Date().toISOString().split('T')[0],
        status: 'Timbrada',
        type: 'Ingreso'
      });
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col"
          >
            {/* Header */}
            <div className="bg-brand-navy p-6 text-white relative">
              <button 
                onClick={onClose}
                className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-emerald-500 p-2 rounded-xl">
                  <ShieldCheck size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Demo: Facturador Pro</h3>
                  <p className="text-emerald-400 text-xs font-bold tracking-wider uppercase">Entorno de Pruebas Seguro</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 bg-white/5 p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2">
                  <Wifi size={14} className="text-emerald-400" />
                  <span className="text-xs font-medium">Conexión SAT: <span className="text-emerald-400">Estable</span></span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Hash size={14} className="text-slate-400" />
                  <span className="text-xs font-medium">FOLIO: <span className="text-white">A-2026-001</span></span>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              {step === 'form' ? (
                <div className="space-y-8">
                  {/* Receptor Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <User size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Receptor</span>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h4 className="text-lg font-bold text-brand-navy">CLIENTE VIP MÉXICO S.A.</h4>
                      <div className="grid grid-cols-2 gap-4 mt-3">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">RFC</p>
                          <p className="text-sm font-medium text-slate-700">CVM123456789</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Régimen</p>
                          <p className="text-sm font-medium text-slate-700">601 - General de Ley Personas Morales</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Concept Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Briefcase size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Conceptos</span>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-slate-200">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-brand-navy">Servicios de Consultoría TI</h4>
                          <p className="text-xs text-slate-500 mt-1">Clave SAT: 81111508</p>
                        </div>
                        <p className="text-lg font-bold text-brand-navy">$25,000.00</p>
                      </div>
                    </div>
                  </div>

                  {/* Totals Section */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center text-slate-500">
                      <span className="text-sm font-medium">Subtotal</span>
                      <span className="text-sm font-bold">$25,000.00</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-500">
                      <span className="text-sm font-medium">IVA (16%)</span>
                      <span className="text-sm font-bold">$4,000.00</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                      <span className="text-base font-bold text-brand-navy">Total CFDI 4.0</span>
                      <span className="text-2xl font-black text-brand-navy">$29,000.00</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={handleStamp}
                    disabled={isStamping}
                    className={`w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                      isStamping 
                        ? 'bg-slate-400 cursor-not-allowed' 
                        : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20'
                    }`}
                  >
                    {isStamping ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Timbrando con el SAT...
                      </>
                    ) : (
                      <>
                        <FileCheck size={20} />
                        Timbrar Factura Certificada
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-brand-navy">¡Factura Timbrada con Éxito!</h3>
                    <p className="text-slate-500 mt-2">El CFDI 4.0 ha sido certificado por el SAT y enviado al cliente.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-6">
                    <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all">
                      Descargar XML
                    </button>
                    <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all">
                      Ver Factura
                    </button>
                  </div>

                  <button 
                    onClick={onClose}
                    className="text-sm font-bold text-brand-navy hover:underline pt-4"
                  >
                    Volver al listado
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
