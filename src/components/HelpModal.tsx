import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  HelpCircle, 
  Book, 
  MessageSquare, 
  Phone, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Search,
  FileText,
  ShieldCheck
} from "lucide-react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const categories = [
    { icon: <FileText size={20} />, title: "Facturación", desc: "Cómo emitir, cancelar y gestionar CFDI 4.0" },
    { icon: <ShieldCheck size={20} />, title: "Seguridad", desc: "Configuración de e.firma y sellos CSD" },
    { icon: <Book size={20} />, title: "Guías SAT", desc: "Reglamentaciones y leyes fiscales actualizadas" },
    { icon: <MessageSquare size={20} />, title: "Soporte", desc: "Chat directo con nuestros contadores" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-3xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="bg-brand-navy p-8 text-white relative">
              <button onClick={onClose} className="absolute right-8 top-8 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-gold p-3 rounded-2xl">
                  <HelpCircle size={24} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Centro de Ayuda</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-widest uppercase">Soporte y Documentación</p>
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="¿En qué podemos ayudarte hoy?" 
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl outline-none focus:bg-white/20 transition-all text-sm placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Temas Populares</h4>
                <div className="space-y-3">
                  {categories.map((cat, i) => (
                    <button 
                      key={i}
                      className="w-full p-4 rounded-2xl border border-slate-100 hover:border-brand-navy/20 hover:bg-slate-50 flex items-center gap-4 group transition-all text-left"
                    >
                      <div className="h-10 w-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all">
                        {cat.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-brand-navy">{cat.title}</p>
                        <p className="text-[10px] text-slate-500">{cat.desc}</p>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-brand-navy" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Contacto Directo</h4>
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-navy">Línea VIP</p>
                        <p className="text-xs text-slate-500">800-CONTA-PRO</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-navy">Correo Electrónico</p>
                        <p className="text-xs text-slate-500">soporte@contapro.mx</p>
                      </div>
                    </div>
                  </div>
                  <hr className="my-6 border-slate-200" />
                  <div className="bg-brand-navy text-white p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1">Horario de Atención</p>
                    <p className="text-xs">Lunes a Viernes: 9:00 AM - 7:00 PM</p>
                    <p className="text-xs">Sábados: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 text-brand-navy font-bold text-sm hover:gap-3 transition-all">
                  Ver base de conocimientos completa <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
