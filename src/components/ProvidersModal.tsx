import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Building2, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink,
  MoreVertical,
  Star,
  ShieldCheck,
  CreditCard
} from "lucide-react";
import { NewProviderForm } from "./NewProviderForm";

interface ProvidersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProvidersModal({ isOpen, onClose }: ProvidersModalProps) {
  const [isNewProviderOpen, setIsNewProviderOpen] = useState(false);
  const [providers, setProviders] = useState([
    { id: 1, name: 'Papelería El Centro', rfc: 'PCE950101ABC', category: 'Insumos', rating: 4.8, status: 'Verificado' },
    { id: 2, name: 'Servicios Eléctricos MX', rfc: 'SEM120505XYZ', category: 'Servicios', rating: 4.5, status: 'Verificado' },
    { id: 3, name: 'Amazon Business', rfc: 'ABU150808GHI', category: 'Tecnología', rating: 4.9, status: 'Verificado' },
  ]);

  const handleAddProvider = (newProvider: any) => {
    setProviders(prev => [newProvider, ...prev]);
  };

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
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold p-2 rounded-xl">
                    <Building2 size={20} className="text-brand-navy" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Directorio de Proveedores</h3>
                    <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Gestión de Alianzas Comerciales</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsNewProviderOpen(true)}
                  className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
                >
                  <Plus size={16} />
                  Nuevo Proveedor
                </button>
              </div>
            </div>

            <div className="p-6 border-b border-slate-100 flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" placeholder="Buscar por nombre, RFC o categoría..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-brand-navy" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {providers.map((provider) => (
                  <div key={provider.id} className="bg-white border border-slate-100 p-5 rounded-3xl hover:border-brand-navy/20 hover:shadow-lg transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-brand-navy">
                          <Building2 size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-navy">{provider.name}</h4>
                          <p className="text-[10px] text-slate-400 font-mono uppercase">{provider.rfc}</p>
                        </div>
                      </div>
                      <button className="text-slate-300 hover:text-brand-navy transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1 text-brand-gold">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs font-bold text-brand-navy">{provider.rating}</span>
                      </div>
                      <div className="h-4 w-px bg-slate-100" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-50 px-2 py-1 rounded-lg">{provider.category}</span>
                      <div className="flex items-center gap-1 text-emerald-500 ml-auto">
                        <ShieldCheck size={14} />
                        <span className="text-[10px] font-bold uppercase">{provider.status}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-50">
                      <button className="flex items-center justify-center gap-2 py-2 rounded-xl text-[10px] font-bold text-slate-600 hover:bg-slate-50 border border-slate-100 transition-all">
                        <CreditCard size={14} />
                        Pagos
                      </button>
                      <button className="flex items-center justify-center gap-2 py-2 rounded-xl text-[10px] font-bold bg-brand-navy text-white hover:bg-slate-800 transition-all">
                        <ExternalLink size={14} />
                        Ver Perfil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <NewProviderForm 
              isOpen={isNewProviderOpen} 
              onClose={() => setIsNewProviderOpen(false)} 
              onSuccess={handleAddProvider}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
