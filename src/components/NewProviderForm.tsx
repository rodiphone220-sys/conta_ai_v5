import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2,
  Loader2,
  Globe,
  Briefcase,
  Star,
  Tag
} from "lucide-react";

interface NewProviderFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (provider: any) => void;
}

export function NewProviderForm({ isOpen, onClose, onSuccess }: NewProviderFormProps) {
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
        name: 'PROVEEDOR ESTRATÉGICO GLOBAL S.A.',
        rfc: 'PEG240409XYZ',
        category: 'Servicios Especializados',
        rating: 5.0,
        status: 'Verificado',
        email: 'ventas@proveedorglobal.mx',
        phone: '55 1234 9999'
      });
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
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
                  <Building2 size={20} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Registro de Nuevo Proveedor</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Alta en Directorio Comercial</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 bg-white/5 p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span className="text-xs font-medium">Validación SAT: <span className="text-emerald-400">Activa</span></span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-brand-gold" />
                  <span className="text-xs font-medium">Categorización: <span className="text-white">Inteligente</span></span>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              {step === 'form' ? (
                <form onSubmit={handleSave} className="space-y-8">
                  {/* Fiscal Data Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Briefcase size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Información del Proveedor</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Razón Social</label>
                        <input 
                          type="text" 
                          placeholder="Nombre legal del proveedor"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">RFC</label>
                        <input 
                          type="text" 
                          placeholder="ABC123456XYZ"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium uppercase"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Categoría</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium">
                          <option>Insumos de Oficina</option>
                          <option>Servicios Profesionales</option>
                          <option>Tecnología y Software</option>
                          <option>Logística y Transporte</option>
                          <option>Mantenimiento</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Calificación Inicial</label>
                        <div className="flex items-center gap-2 h-[46px] px-4 bg-slate-50 border border-slate-200 rounded-2xl">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} size={18} className={star <= 4 ? "text-brand-gold fill-brand-gold" : "text-slate-300"} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Mail size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Contacto Comercial</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Correo Electrónico</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                          <input 
                            type="email" 
                            placeholder="ventas@proveedor.com"
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Teléfono</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                          <input 
                            type="tel" 
                            placeholder="55 1234 5678"
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Ubicación</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Código Postal</label>
                        <input 
                          type="text" 
                          placeholder="00000"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          required
                        />
                      </div>
                      <div className="md:col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Ciudad / Estado</label>
                        <input 
                          type="text" 
                          placeholder="Ciudad de México"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                        />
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
                        Guardando Proveedor...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Registrar Proveedor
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
                    <h3 className="text-2xl font-bold text-brand-navy">¡Proveedor Registrado!</h3>
                    <p className="text-slate-500 mt-2">El proveedor ha sido añadido exitosamente a tu directorio comercial.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-6">
                    <button 
                      onClick={onClose}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      Cerrar
                    </button>
                    <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all">
                      Ver Directorio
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
