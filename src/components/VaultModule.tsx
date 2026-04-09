import React, { useState } from "react";
import { 
  Lock, 
  ShieldCheck, 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  MoreVertical,
  Calendar,
  Cloud,
  Database,
  ShieldAlert
} from "lucide-react";

export function VaultModule() {
  const [files, setFiles] = useState([
    { id: 1, name: 'CSD_Empresa_2026.zip', type: 'Certificados', size: '2.4 MB', date: '2026-04-01', security: 'Alta' },
    { id: 2, name: 'eFirma_Vigente.key', type: 'Llaves', size: '1.2 KB', date: '2026-03-15', security: 'Crítica' },
    { id: 3, name: 'Acta_Constitutiva.pdf', type: 'Legal', size: '15.8 MB', date: '2026-01-10', security: 'Media' },
    { id: 4, name: 'Contrato_Arrendamiento.pdf', type: 'Legal', size: '4.2 MB', date: '2026-02-20', security: 'Media' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Bóveda Fiscal</h2>
          <p className="text-slate-500 mt-1">Tus documentos más sensibles protegidos con encriptación de grado bancario.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border-2 border-slate-100 text-brand-navy px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all">
            <Cloud size={20} />
            Sincronizar
          </button>
          <button className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
            <Lock size={20} />
            Subir Archivo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-brand-navy text-white p-6 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldCheck size={80} />
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Estatus de Seguridad</p>
          <h4 className="text-2xl font-bold">Protección Activa</h4>
          <div className="flex items-center gap-2 mt-4 text-emerald-400">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold">Encriptación AES-256</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Database size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Espacio Usado</p>
            <p className="text-xl font-bold text-brand-navy">24.5 MB / 5 GB</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Próximo Vencimiento</p>
            <p className="text-xl font-bold text-brand-navy">CSD (120 días)</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar documentos..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Categorías
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre del Archivo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo / Tamaño</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seguridad</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha Subida</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {files.map((file) => (
                <tr key={file.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <FileText className="text-slate-400" size={20} />
                      <p className="text-sm font-bold text-brand-navy">{file.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-brand-navy font-medium">{file.type}</p>
                    <p className="text-[10px] text-slate-400">{file.size}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      file.security === 'Crítica' ? 'bg-rose-100 text-rose-700' : 
                      file.security === 'Alta' ? 'bg-emerald-100 text-emerald-700' : 
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {file.security}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-500">{file.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Ver" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Eye size={16} />
                      </button>
                      <button title="Descargar" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Download size={16} />
                      </button>
                      <button title="Más opciones" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
