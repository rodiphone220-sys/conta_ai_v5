import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  MoreVertical, 
  Edit2, 
  Trash2,
  ExternalLink,
  Building2
} from "lucide-react";
import { NewClientForm } from "./NewClientForm";

export function ClientsModule() {
  const [isNewClientOpen, setIsNewClientOpen] = useState(false);
  const [clients, setClients] = useState([
    { id: 1, name: 'Tech Solutions S.A. de C.V.', rfc: 'TSO120304XYZ', email: 'contacto@techsolutions.mx', phone: '55 1234 5678', status: 'Activo', balance: 12000.00 },
    { id: 2, name: 'Servicios Web S.C.', rfc: 'SWE950101ABC', email: 'admin@serviciosweb.com', phone: '55 8765 4321', status: 'Activo', balance: 0.00 },
    { id: 3, name: 'Consultoría Integral', rfc: 'CIN880808123', email: 'info@consultoria.mx', phone: '55 4433 2211', status: 'Inactivo', balance: 0.00 },
    { id: 4, name: 'Retail México', rfc: 'RME101010GHI', email: 'ventas@retailmx.com', phone: '55 9988 7766', status: 'Activo', balance: 8900.00 },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Clientes</h2>
          <p className="text-slate-500 mt-1">Administra tu cartera de clientes, sus datos fiscales y saldos pendientes.</p>
        </div>
        
        <button 
          onClick={() => setIsNewClientOpen(true)}
          className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20"
        >
          <Plus size={20} />
          Nuevo Cliente
        </button>
      </div>

      <NewClientForm 
        isOpen={isNewClientOpen} 
        onClose={() => setIsNewClientOpen(false)}
        onSuccess={(newClient) => {
          setClients([newClient, ...clients]);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-navy/5 text-brand-navy flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Clientes</p>
            <p className="text-xl font-bold text-brand-navy">128</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nuevos este mes</p>
            <p className="text-xl font-bold text-brand-navy">12</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <ExternalLink size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Saldo por Cobrar</p>
            <p className="text-xl font-bold text-brand-navy">$20,900.00</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre, RFC o correo..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-navy transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Filtros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre / RFC</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contacto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Saldo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{client.name}</p>
                    <p className="text-[10px] text-slate-400">{client.rfc}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail size={12} /> {client.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone size={12} /> {client.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      client.status === 'Activo' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className={`text-sm font-bold ${client.balance > 0 ? 'text-rose-500' : 'text-brand-navy'}`}>
                      ${client.balance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Editar" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Edit2 size={16} />
                      </button>
                      <button title="Ver Detalles" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <ExternalLink size={16} />
                      </button>
                      <button title="Eliminar" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-rose-500 transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Trash2 size={16} />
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
