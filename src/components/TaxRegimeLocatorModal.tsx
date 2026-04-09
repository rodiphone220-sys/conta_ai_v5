import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  Info, 
  Target, 
  Sparkles,
  ChevronRight,
  Building2,
  User,
  DollarSign,
  Briefcase
} from "lucide-react";

interface TaxRegimeLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TaxRegimeLocatorModal({ isOpen, onClose }: TaxRegimeLocatorModalProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    type: "",
    income: "",
    activity: ""
  });

  const handleNext = () => setStep(step + 1);
  const handleReset = () => {
    setStep(1);
    setAnswers({ type: "", income: "", activity: "" });
  };

  const getRecommendation = () => {
    if (answers.type === "fisica") {
      if (Number(answers.income) <= 3500000) return {
        name: "RESICO (Régimen Simplificado de Confianza)",
        benefits: ["Tasas de ISR del 1% al 2.5%", "Simplificación administrativa", "No requiere deducciones para ISR"],
        description: "Ideal para emprendedores y profesionales con ingresos menores a 3.5 MDP anuales."
      };
      return {
        name: "Persona Física con Actividad Empresarial",
        benefits: ["Deducciones ilimitadas", "Sin límite de ingresos", "Acceso a beneficios por inversiones"],
        description: "Para negocios consolidados con altos gastos operativos."
      };
    }
    return {
      name: "Persona Moral (Régimen General)",
      benefits: ["Estructura corporativa sólida", "Deducciones integrales", "Ideal para sociedades"],
      description: "El régimen estándar para empresas constituidas como sociedades."
    };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="bg-brand-navy p-6 text-white relative">
              <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-brand-gold p-2 rounded-xl">
                  <Target size={20} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Localizador de Régimen</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Optimización Fiscal Inteligente</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h4 className="text-2xl font-bold text-brand-navy">¿Cómo planeas operar?</h4>
                    <p className="text-slate-500 mt-2">Selecciona tu tipo de personalidad jurídica.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => { setAnswers({...answers, type: 'fisica'}); handleNext(); }}
                      className={`p-6 rounded-3xl border-2 transition-all text-left group ${answers.type === 'fisica' ? 'border-brand-navy bg-brand-navy/5' : 'border-slate-100 hover:border-brand-navy/20'}`}
                    >
                      <User className="text-brand-navy mb-4" size={32} />
                      <h5 className="font-bold text-brand-navy">Persona Física</h5>
                      <p className="text-xs text-slate-500 mt-1">Individuo con actividad económica.</p>
                    </button>
                    <button 
                      onClick={() => { setAnswers({...answers, type: 'moral'}); handleNext(); }}
                      className={`p-6 rounded-3xl border-2 transition-all text-left group ${answers.type === 'moral' ? 'border-brand-navy bg-brand-navy/5' : 'border-slate-100 hover:border-brand-navy/20'}`}
                    >
                      <Building2 className="text-brand-navy mb-4" size={32} />
                      <h5 className="font-bold text-brand-navy">Persona Moral</h5>
                      <p className="text-xs text-slate-500 mt-1">Sociedad o empresa constituida.</p>
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h4 className="text-2xl font-bold text-brand-navy">Ingresos Estimados</h4>
                    <p className="text-slate-500 mt-2">¿Cuál es tu proyección de ingresos anuales?</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Menos de $3.5 MDP', value: '3000000' },
                      { label: 'Entre $3.5 MDP y $10 MDP', value: '5000000' },
                      { label: 'Más de $10 MDP', value: '15000000' }
                    ].map((opt) => (
                      <button 
                        key={opt.value}
                        onClick={() => { setAnswers({...answers, income: opt.value}); handleNext(); }}
                        className="w-full p-4 rounded-2xl border border-slate-100 hover:border-brand-navy/20 hover:bg-slate-50 flex items-center justify-between group transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <DollarSign size={18} className="text-slate-400 group-hover:text-brand-navy" />
                          <span className="font-bold text-brand-navy">{opt.label}</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-300 group-hover:text-brand-navy" />
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setStep(1)} className="text-sm font-bold text-slate-400 hover:text-brand-navy transition-colors">Volver atrás</button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Sparkles size={80} className="text-emerald-500" />
                    </div>
                    <div className="h-16 w-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2">Recomendación Ideal</h4>
                    <h5 className="text-2xl font-bold text-brand-navy mb-4">{getRecommendation().name}</h5>
                    <p className="text-sm text-slate-600 mb-6">{getRecommendation().description}</p>
                    
                    <div className="space-y-3 text-left max-w-sm mx-auto">
                      {getRecommendation().benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs font-bold text-brand-navy">
                          <div className="h-2 w-2 rounded-full bg-emerald-500" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={handleReset} className="flex-1 py-4 rounded-2xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all">
                      Reiniciar Test
                    </button>
                    <button onClick={onClose} className="flex-1 py-4 rounded-2xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all shadow-xl shadow-brand-navy/20">
                      Aplicar a mi Perfil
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
