import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  GraduationCap,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Settings
} from "lucide-react";
import { TrainingModule } from "./TrainingModule";

interface SetupTrainingModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageId: number;
}

export function SetupTrainingModal({ isOpen, onClose, packageId }: SetupTrainingModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-5xl h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
          >
            {/* Header */}
            <div className="bg-brand-navy p-6 text-white relative shrink-0">
              <button 
                onClick={onClose}
                className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-brand-gold p-2 rounded-xl">
                  <GraduationCap size={24} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Configuración y Capacitación Inicial</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Domina tu plataforma al 100%</p>
                </div>
              </div>

              <div className="flex items-center gap-6 mt-6 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Estado de Cuenta</p>
                    <p className="text-xs font-bold text-white">Perfil SAT Validado</p>
                  </div>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Progreso de Configuración</p>
                    <p className="text-[10px] font-bold text-brand-gold">33%</p>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-gold w-1/3" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
              <TrainingModule packageId={packageId} />
            </div>

            {/* Footer */}
            <div className="p-6 bg-white border-t border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Entorno Seguro de Configuración</span>
              </div>
              <button 
                onClick={onClose}
                className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
              >
                Entendido, Continuar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
