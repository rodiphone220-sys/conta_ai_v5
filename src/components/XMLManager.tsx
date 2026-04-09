import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Download, 
  Search, 
  Filter, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  Eye,
  MoreVertical,
  CloudDownload,
  Database
} from "lucide-react";

export function XMLManager() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [xmls, setXmls] = useState([
    { id: 1, folio: 'A-1245', rfc: 'GOMJ880101XYZ', name: 'Servicios Digitales MX', total: 12450.00, date: '2026-04-08', type: 'Ingreso', status: 'Vigente' },
    { id: 2, folio: 'F-992', rfc: 'SAT970701NN3', name: 'Papelería El Centro', total: 850.50, date: '2026-04-07', type: 'Egreso', status: 'Vigente' },
    { id: 3, folio: 'B-331', rfc: 'TEL920101T12', name: 'Telecomunicaciones del Norte', total: 3200.00, date: '2026-04-06', type: 'Egreso', status: 'Cancelado' },
    { id: 4, folio: 'A-1244', rfc: 'XAXX010101000', name: 'Venta Público General', total: 5400.00, date: '2026-04-05', type: 'Ingreso', status: 'Vigente' },
  ]);

  const handleSync = () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Descarga de XML SAT</h2>
          <p className="text-slate-500 mt-1">
            Nuestra plataforma automatiza este proceso conectándose directamente con las APIs del SAT y sistemas bancarios para ofrecerte control total en segundos.
          </p>
        </div>
        
        <button 
          onClick={handleSync}
          disabled={isSyncing}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
            isSyncing 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-brand-navy text-white hover:bg-slate-800 shadow-brand-navy/20'
          }`}
        >
          {isSyncing ? (
            <RefreshCw className="h-5 w-5 animate-spin" />
          ) : (
            <CloudDownload className="h-5 w-5" />
          )}
          {isSyncing ? 'Sincronizando...' : 'Sincronizar con SAT'}
        </button>
      </div>

      <AnimatePresence>
        {isSyncing && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-brand-navy text-white p-6 rounded-3xl overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Database size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Conexión Segura Establecida</span>
                <span className="text-xs font-bold">{syncProgress}%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${syncProgress}%` }}
                />
              </div>
              <p className="mt-4 text-sm text-slate-300 font-mono">
                {syncProgress < 30 && "> Iniciando handshake con WebService SAT..."}
                {syncProgress >= 30 && syncProgress < 60 && "> Recuperando metadatos de CFDI 4.0..."}
                {syncProgress >= 60 && syncProgress < 90 && "> Descargando paquetes XML y validando firmas..."}
                {syncProgress >= 90 && "> Sincronización finalizada. Actualizando bóveda local."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3 text-emerald-700"
          >
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm font-bold">¡Sincronización exitosa! Se han descargado 24 nuevos comprobantes fiscales.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por RFC, Nombre o Folio..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Filter size={16} />
              Filtros
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Calendar size={16} />
              Abril 2026
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Folio / Fecha</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Emisor / Receptor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo / Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {xmls.map((xml) => (
                <tr key={xml.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{xml.folio}</p>
                    <p className="text-[10px] text-slate-400">{xml.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{xml.name}</p>
                    <p className="text-[10px] text-slate-400">{xml.rfc}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        xml.type === 'Ingreso' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {xml.type}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        xml.status === 'Vigente' ? 'bg-slate-100 text-slate-600' : 'bg-red-100 text-red-700'
                      }`}>
                        {xml.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">${xml.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Download size={16} />
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">Mostrando 4 de 128 comprobantes</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-400 cursor-not-allowed">Anterior</button>
            <button className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-brand-navy hover:bg-white transition-all shadow-sm">Siguiente</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Vigentes</p>
            <p className="text-xl font-bold text-brand-navy">112</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Cancelados</p>
            <p className="text-xl font-bold text-brand-navy">16</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Pendientes Validar</p>
            <p className="text-xl font-bold text-brand-navy">3</p>
          </div>
        </div>
      </div>
    </div>
  );
}
