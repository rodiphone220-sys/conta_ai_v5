import React from "react";
import { motion } from "motion/react";
import { 
  Building2, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  DollarSign, 
  FileText,
  Users,
  LayoutDashboard,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export function MultiCompanyModule() {
  const companies = [
    { 
      id: 1, 
      name: 'RM Consultores S.C.', 
      rfc: 'RMC120505ABC', 
      regime: 'General de Ley Personas Morales',
      revenue: 1250000, 
      status: 'Active',
      isMatriz: true
    },
    { 
      id: 2, 
      name: 'E-commerce Solutions MX', 
      rfc: 'ESM950101XYZ', 
      regime: 'RESICO',
      revenue: 450000, 
      status: 'Active',
      isMatriz: false
    },
    { 
      id: 3, 
      name: 'Inmobiliaria RM', 
      rfc: 'IRM150808GHI', 
      regime: 'Arrendamiento',
      revenue: 280000, 
      status: 'Active',
      isMatriz: false
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Gestión Multiempresa</h2>
          <p className="text-slate-500 mt-1">Administra múltiples RFCs desde una sola cuenta centralizada.</p>
        </div>
        <button className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
          <Plus size={18} />
          Agregar Nuevo RFC
        </button>
      </div>

      {/* Consolidated View */}
      <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <LayoutDashboard size={24} className="text-brand-gold" />
            Vista Consolidada del Grupo
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Ingresos Totales Grupo</p>
              <p className="text-3xl font-bold text-white">$1,980,000</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-emerald-400 font-bold">
                <TrendingUp size={14} /> +8.5% vs mes ant.
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Impuestos por Enterar</p>
              <p className="text-3xl font-bold text-white">$342,500</p>
              <p className="text-xs text-slate-400 mt-2">Consolidado de 3 RFCs</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Colaboradores Totales</p>
              <p className="text-3xl font-bold text-white">24</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-slate-400 font-bold">
                <Users size={14} /> Distribuidos en grupo
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="font-bold text-brand-navy">Empresas Registradas</h4>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Buscar RFC..." 
                  className="pl-8 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-brand-navy"
                />
              </div>
            </div>
          </div>

          {companies.map((company, i) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-brand-navy transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 ${company.isMatriz ? 'bg-brand-navy text-white' : 'bg-slate-100 text-brand-navy'}`}>
                    <Building2 size={28} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h5 className="font-bold text-brand-navy text-lg">{company.name}</h5>
                      {company.isMatriz && (
                        <span className="px-2 py-0.5 bg-brand-gold/20 text-brand-navy text-[10px] font-bold uppercase rounded">Matriz</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 font-mono">{company.rfc}</p>
                    <p className="text-xs text-slate-400 mt-1">{company.regime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingresos Mes</p>
                    <p className="text-lg font-bold text-brand-navy">{company.revenue.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</p>
                  </div>
                  <button className="bg-slate-50 text-brand-navy p-3 rounded-xl hover:bg-brand-navy hover:text-white transition-all">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions & Info */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-brand-navy mb-6">Configuración Global</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-white transition-all">
                <div className="flex items-center gap-3">
                  <Users size={18} className="text-brand-navy" />
                  <span className="text-sm font-bold text-brand-navy">Permisos de Equipo</span>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-white transition-all">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-brand-navy" />
                  <span className="text-sm font-bold text-brand-navy">Reportes Consolidados</span>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-white transition-all">
                <div className="flex items-center gap-3">
                  <DollarSign size={18} className="text-brand-navy" />
                  <span className="text-sm font-bold text-brand-navy">Facturación Centralizada</span>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
            <div className="flex items-center gap-3 mb-4 text-emerald-600">
              <CheckCircle2 size={24} />
              <h4 className="font-bold text-emerald-900">Sincronización Activa</h4>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Todos tus RFCs están sincronizados con el SAT y sus respectivos bancos. Los datos se actualizan cada 15 minutos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
