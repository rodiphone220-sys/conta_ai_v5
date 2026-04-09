import React, { useState } from "react";
import { 
  Settings, 
  Building2, 
  User, 
  ShieldCheck, 
  CreditCard, 
  Bell, 
  Lock, 
  Save,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  FileText,
  MapPin
} from "lucide-react";

export function SettingsModule() {
  const [activeSection, setActiveSection] = useState<'company' | 'sat' | 'regimen' | 'account'>('company');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Configuración</h2>
          <p className="text-slate-500 mt-1">Administra los datos de tu empresa, perfil fiscal y preferencias de la cuenta.</p>
        </div>
        
        <button className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
          <Save size={20} />
          Guardar Cambios
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="w-full lg:w-64 shrink-0 space-y-2">
          <button 
            onClick={() => setActiveSection('company')}
            className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeSection === 'company' ? 'bg-brand-navy text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Building2 size={18} />
            Empresa
          </button>
          <button 
            onClick={() => setActiveSection('sat')}
            className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeSection === 'sat' ? 'bg-brand-navy text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck size={18} />
            Perfil SAT
          </button>
          <button 
            onClick={() => setActiveSection('regimen')}
            className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeSection === 'regimen' ? 'bg-brand-navy text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Briefcase size={18} />
            Régimen Tributario
          </button>
          <button 
            onClick={() => setActiveSection('account')}
            className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeSection === 'account' ? 'bg-brand-navy text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <User size={18} />
            Cuenta y Seguridad
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          {activeSection === 'company' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-brand-navy border-b border-slate-100 pb-4">Datos de la Empresa</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Razón Social</label>
                  <input type="text" defaultValue="RM Consultores S.A. de C.V." className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">RFC</label>
                  <input type="text" defaultValue="RMC900101XYZ" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nombre Comercial</label>
                  <input type="text" defaultValue="RM Consultores" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Teléfono</label>
                  <input type="text" defaultValue="55 1234 5678" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Domicilio Fiscal</label>
                <textarea rows={3} defaultValue="Av. Reforma 123, Col. Juárez, Cuauhtémoc, CDMX, CP 06600" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all resize-none" />
              </div>
            </div>
          )}

          {activeSection === 'sat' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-brand-navy border-b border-slate-100 pb-4">Perfil SAT y Certificados</h3>
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4">
                <CheckCircle2 className="text-emerald-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-900">Certificados Vigentes</p>
                  <p className="text-xs text-emerald-700">Tus CSD están activos y vencen en 120 días.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-navy transition-all cursor-pointer group">
                  <div className="h-12 w-12 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mb-3 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <FileText size={24} />
                  </div>
                  <p className="text-sm font-bold text-brand-navy">Actualizar .CER</p>
                  <p className="text-[10px] text-slate-400 mt-1">Certificado de Sello Digital</p>
                </div>
                <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center hover:border-brand-navy transition-all cursor-pointer group">
                  <div className="h-12 w-12 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mb-3 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <Lock size={24} />
                  </div>
                  <p className="text-sm font-bold text-brand-navy">Actualizar .KEY</p>
                  <p className="text-[10px] text-slate-400 mt-1">Llave privada del sello</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'regimen' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-brand-navy border-b border-slate-100 pb-4">Régimen Tributario</h3>
              <div className="space-y-4">
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl relative group cursor-pointer hover:border-brand-navy transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-brand-navy">626 - Régimen Simplificado de Confianza</h4>
                    <CheckCircle2 className="text-emerald-500" size={20} />
                  </div>
                  <p className="text-sm text-slate-500">Régimen actual detectado en tu Constancia de Situación Fiscal.</p>
                </div>
                <div className="p-6 bg-white border border-slate-100 rounded-2xl opacity-50">
                  <h4 className="font-bold text-slate-400">601 - General de Ley Personas Morales</h4>
                  <p className="text-sm text-slate-400 mt-2">No aplica para tu RFC actual.</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-brand-navy border-b border-slate-100 pb-4">Cuenta y Seguridad</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-brand-navy text-white flex items-center justify-center">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-navy">Usuario Demo</p>
                      <p className="text-xs text-slate-500">rodiphone220@gmail.com</p>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-brand-navy hover:underline">Editar Perfil</button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-brand-navy">Autenticación de dos pasos</p>
                      <p className="text-xs text-slate-500">Añade una capa extra de seguridad a tu cuenta.</p>
                    </div>
                    <div className="h-6 w-11 bg-slate-200 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full transition-all" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-brand-navy">Notificaciones por Correo</p>
                      <p className="text-xs text-slate-500">Recibe alertas de facturas y vencimientos.</p>
                    </div>
                    <div className="h-6 w-11 bg-brand-navy rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full transition-all" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
