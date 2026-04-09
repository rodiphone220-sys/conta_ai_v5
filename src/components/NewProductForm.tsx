import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Package, 
  Tag, 
  DollarSign, 
  ShieldCheck, 
  CheckCircle2,
  Loader2,
  Hash,
  Layers,
  Info,
  Briefcase
} from "lucide-react";

interface NewProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (product: any) => void;
}

export function NewProductForm({ isOpen, onClose, onSuccess }: NewProductFormProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API saving process
    setTimeout(() => {
      setIsSaving(false);
      setStep('success');
      onSuccess({
        id: Date.now(),
        code: '81111500',
        name: 'NUEVO SERVICIO PROFESIONAL',
        unit: 'E48 - Unidad de servicio',
        price: 5000.00,
        tax: '16% IVA',
        status: 'Activo'
      });
    }, 2000);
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
                <div className="bg-brand-gold p-2 rounded-xl">
                  <Package size={20} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Nuevo Producto o Servicio</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Catálogo CFDI 4.0</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 bg-white/5 p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span className="text-xs font-medium">Claves SAT: <span className="text-emerald-400">Validadas</span></span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Info size={14} className="text-slate-400" />
                  <span className="text-xs font-medium">Unidad: <span className="text-white">E48 / H87</span></span>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              {step === 'form' ? (
                <form onSubmit={handleSave} className="space-y-8">
                  {/* General Data Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Tag size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Identificación</span>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Nombre del Producto o Servicio</label>
                      <input 
                        type="text" 
                        placeholder="Ej. Consultoría Especializada en TI"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Clave SAT (Producto/Servicio)</label>
                        <div className="relative">
                          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                          <input 
                            type="text" 
                            placeholder="81111508"
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Clave Unidad SAT</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium">
                          <option>E48 - Unidad de servicio</option>
                          <option>H87 - Pieza</option>
                          <option>KGM - Kilogramo</option>
                          <option>LTR - Litro</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Taxes Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <DollarSign size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Precios e Impuestos</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Precio Unitario (Base)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                          <input 
                            type="number" 
                            step="0.01"
                            placeholder="0.00"
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Impuesto (IVA)</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium">
                          <option>16% IVA (Trasladado)</option>
                          <option>8% IVA (Fronterizo)</option>
                          <option>0% IVA</option>
                          <option>Exento</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={`w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                      isSaving 
                        ? 'bg-slate-400 cursor-not-allowed' 
                        : 'bg-brand-navy hover:bg-slate-800 shadow-brand-navy/20'
                    }`}
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Guardando Item...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Registrar en Catálogo
                      </>
                    )}
                  </button>
                </form>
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
                    <h3 className="text-2xl font-bold text-brand-navy">¡Item Registrado!</h3>
                    <p className="text-slate-500 mt-2">El producto o servicio ha sido agregado exitosamente a tu catálogo fiscal.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-6">
                    <button 
                      onClick={onClose}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      Cerrar
                    </button>
                    <button 
                      onClick={() => {
                        setStep('form');
                      }}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all"
                    >
                      Agregar Otro
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
