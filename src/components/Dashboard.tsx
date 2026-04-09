import { motion } from "motion/react";
import React, { useState } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  TrendingUp, 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  Search, 
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  DollarSign,
  Calendar,
  PieChart,
  Sparkles,
  Bot,
  ShieldAlert,
  Target,
  Zap,
  CheckCircle2,
  BookOpen,
  RefreshCw,
  BarChart3,
  MessageSquare,
  ShieldCheck,
  HelpCircle,
  ScanLine,
  Truck,
  Building2,
  History,
  FileSpreadsheet,
  Wallet,
  MapPin,
  Lock,
  Mail,
  Headphones,
  LineChart,
  FileCheck,
  ShieldQuestion,
  GraduationCap,
  Activity,
  ChevronRight,
  CloudDownload
} from "lucide-react";
import { APP_CONTENT } from "../constants";
import { TrainingModule } from "./TrainingModule";
import { XMLManager } from "./XMLManager";
import { InvoicingModule } from "./InvoicingModule";
import { ClientsModule } from "./ClientsModule";
import { ProductsModule } from "./ProductsModule";
import { ExpensesModule } from "./ExpensesModule";
import { VaultModule } from "./VaultModule";
import { SettingsModule } from "./SettingsModule";
import { AIAssistantModule } from "./AIAssistantModule";
import { AuditAIModule } from "./AuditAIModule";
import { AutoReconciliationModule } from "./AutoReconciliationModule";
import { ProviderValidationModule } from "./ProviderValidationModule";
import { ProfitabilityModule } from "./ProfitabilityModule";
import { PredictiveAnalysisModule } from "./PredictiveAnalysisModule";
import { SmartPayrollModule } from "./SmartPayrollModule";
import { MultiCompanyModule } from "./MultiCompanyModule";
import { StrategicSessionsModule } from "./StrategicSessionsModule";
import { CFOVirtualAIModule } from "./CFOVirtualAIModule";
import { DirectMessagingModule } from "./DirectMessagingModule";
import { VIPSupportModule } from "./VIPSupportModule";
import { SimulationsModule } from "./SimulationsModule";
import { CollectionsModal } from "./CollectionsModal";
import { ProvidersModal } from "./ProvidersModal";
import { InvoiceReaderModal } from "./InvoiceReaderModal";
import { ManualReconciliationModal } from "./ManualReconciliationModal";
import { TaxRegimeLocatorModal } from "./TaxRegimeLocatorModal";
import { AIAssistantModal } from "./AIAssistantModal";
import { HelpModal } from "./HelpModal";
import { SetupTrainingModal } from "./SetupTrainingModal";

interface DashboardProps {
  packageId: number;
  onLogout: () => void;
}

export default function Dashboard({ packageId, onLogout }: DashboardProps) {
  const pkg = APP_CONTENT.packages.find(p => p.id === packageId) || APP_CONTENT.packages[0];
  const [isSidebarExpanded, setIsSidebarExpanded] = React.useState(false);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isProvidersOpen, setIsProvidersOpen] = useState(false);
  const [isInvoiceReaderOpen, setIsInvoiceReaderOpen] = useState(false);
  const [isManualReconciliationOpen, setIsManualReconciliationOpen] = useState(false);
  const [isTaxLocatorOpen, setIsTaxLocatorOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isSetupTrainingOpen, setIsSetupTrainingOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Inicio', icon: <LayoutDashboard size={20} />, minPlan: 1 },
    { id: 'tax-locator', label: 'Localizador Régimen', icon: <Target size={20} />, minPlan: 1, action: () => setIsTaxLocatorOpen(true) },
    { id: 'invoicing', label: 'Facturación', icon: <FileText size={20} />, minPlan: 1 },
    { id: 'clients', label: 'Clientes', icon: <Users size={20} />, minPlan: 1 },
    { id: 'products', label: 'Productos/Servicios', icon: <PieChart size={20} />, minPlan: 1 },
    { id: 'expenses', label: 'Gastos', icon: <Wallet size={20} />, minPlan: 1 },
    { id: 'vault', label: 'Bóveda Fiscal', icon: <Lock size={20} />, minPlan: 1 },
    { id: 'training', label: 'Configuración y Capacitación', icon: <GraduationCap size={20} />, minPlan: 1, action: () => setIsSetupTrainingOpen(true) },
    { id: 'settings', label: 'Configuración', icon: <Settings size={20} />, minPlan: 1 },
    { id: 'ai-assistant', label: 'Asistente IA', icon: <Bot size={20} />, minPlan: 1, action: () => setIsAIAssistantOpen(true) },
    { id: 'help', label: 'Ayuda', icon: <HelpCircle size={20} />, minPlan: 1, action: () => setIsHelpOpen(true) },
    
    // Plan 2
    { id: 'stamping-pro', label: 'Facturador Pro', icon: <Zap size={20} />, minPlan: 2 },
    { id: 'collection', label: 'Cobranza', icon: <DollarSign size={20} />, minPlan: 2, action: () => setIsCollectionsOpen(true) },
    { id: 'providers', label: 'Proveedores', icon: <Truck size={20} />, minPlan: 2, action: () => setIsProvidersOpen(true) },
    { id: 'ocr', label: 'Lector de Facturas', icon: <ScanLine size={20} />, minPlan: 2, action: () => setIsInvoiceReaderOpen(true) },
    { id: 'manual-reconciliation', label: 'Conciliación Manual', icon: <RefreshCw size={20} />, minPlan: 2, action: () => setIsManualReconciliationOpen(true) },

    // Plan 3
    { id: 'audit', label: 'Auditoría IA', icon: <Search size={20} />, minPlan: 3 },
    { id: 'auto-reconciliation', label: 'Conciliación Auto.', icon: <Activity size={20} />, minPlan: 3 },
    { id: 'validation', label: 'Validación Prov.', icon: <FileCheck size={20} />, minPlan: 3 },

    // Plan 4
    { id: 'profitability', label: 'Rentabilidad', icon: <BarChart3 size={20} />, minPlan: 4 },
    { id: 'predictive', label: 'Análisis Predictivo', icon: <LineChart size={20} />, minPlan: 4 },
    { id: 'payroll', label: 'Nómina Inteligente', icon: <Users size={20} />, minPlan: 4 },
    { id: 'multi-rfc', label: 'Multiempresa', icon: <Building2 size={20} />, minPlan: 4 },
    { id: 'sessions', label: 'Sesiones Estratég.', icon: <Calendar size={20} />, minPlan: 4 },

    // Plan 5
    { id: 'cfo-ai', label: 'CFO Virtual AI', icon: <Bot size={20} />, minPlan: 5 },
    { id: 'messaging', label: 'Mensajería Directa', icon: <Mail size={20} />, minPlan: 5 },
    { id: 'vip-support', label: 'Soporte VIP', icon: <Headphones size={20} />, minPlan: 5 },
    { id: 'simulations', label: 'Simulaciones', icon: <Target size={20} />, minPlan: 5 },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarExpanded ? 256 : 80 }}
        onMouseEnter={() => setIsSidebarExpanded(true)}
        onMouseLeave={() => setIsSidebarExpanded(false)}
        onTouchStart={() => setIsSidebarExpanded(!isSidebarExpanded)}
        className="bg-brand-navy text-white flex flex-col z-20 shadow-2xl relative"
      >
        <div className="p-6 flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-navy font-display font-bold italic">RM</div>
          <motion.span 
            animate={{ opacity: isSidebarExpanded ? 1 : 0, x: isSidebarExpanded ? 0 : -20 }}
            className="text-xl font-bold tracking-tight"
          >
            CONTA App Pro
          </motion.span>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.filter(item => packageId >= item.minPlan).map(item => (
            <NavItem 
              key={item.id}
              icon={item.icon} 
              label={item.label} 
              active={currentTab === item.id} 
              expanded={isSidebarExpanded} 
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  setCurrentTab(item.id);
                }
              }}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 overflow-hidden">
          <button 
            onClick={onLogout}
            className="flex w-full items-center gap-3 px-3 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all whitespace-nowrap"
          >
            <LogOut size={20} className="shrink-0" />
            <motion.span 
              animate={{ opacity: isSidebarExpanded ? 1 : 0 }}
              className="font-medium"
            >
              Cerrar Sesión
            </motion.span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
              className="lg:hidden p-2 text-slate-400 hover:text-brand-navy"
            >
              <LayoutDashboard size={20} />
            </button>
            <div className="relative hidden sm:block w-64 md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar facturas, clientes o reportes..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-navy transition-all text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Progreso Inicial</p>
              <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-gold w-1/3" />
              </div>
            </div>
            {packageId >= 4 && (
              <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-brand-navy outline-none focus:border-brand-navy transition-all">
                <option>RFC: ABC123456XYZ (Matriz)</option>
                <option>RFC: DEF789012GHI (Sucursal Norte)</option>
                <option>RFC: JKL345678MNO (E-commerce)</option>
              </select>
            )}
            <button className="p-2 text-slate-400 hover:text-brand-navy relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-brand-navy">Usuario Demo</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Plan {pkg.name}</p>
              </div>
              <img src="https://picsum.photos/seed/demo/100/100" alt="Avatar" className="h-10 w-10 rounded-full border-2 border-brand-gold/20" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {currentTab === 'dashboard' ? (
            <div className="space-y-8">
              {/* Welcome Section */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-brand-navy`}>
                      {pkg.name}
                    </span>
                    {packageId === 5 && (
                      <span className="flex items-center gap-1 rounded-full bg-brand-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-gold">
                        <Sparkles size={10} />
                        AI Enabled
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-brand-navy">Hola, Usuario Demo 👋</h1>
                  <p className="text-slate-500 mt-1">Tu objetivo hoy: <span className="font-bold text-brand-navy">{pkg.objective}</span></p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setIsSetupTrainingOpen(true)}
                    className="flex items-center gap-2 bg-brand-gold/10 text-brand-navy border-2 border-brand-gold/20 px-6 py-3 rounded-xl font-bold hover:bg-brand-gold/20 transition-all"
                  >
                    <BookOpen size={20} />
                    Capacitación
                  </button>
                  {packageId >= 1 && (
                    <button 
                      onClick={() => setCurrentTab('invoicing')}
                      className="flex items-center gap-2 bg-white border-2 border-slate-100 text-brand-navy px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all"
                    >
                      <Plus size={20} />
                      Nueva Factura
                    </button>
                  )}
                  {packageId === 5 && (
                    <button 
                      onClick={() => setIsAIAssistantOpen(true)}
                      className="flex items-center gap-2 bg-brand-gold text-brand-navy px-6 py-3 rounded-xl font-bold hover:bg-brand-gold/80 transition-all shadow-lg shadow-brand-gold/20"
                    >
                      <Bot size={20} />
                      Consultar AI
                    </button>
                  )}
                </div>
              </div>

              {/* Onboarding & Quick Access Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                    <GraduationCap size={160} />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-brand-navy mb-2">Configuración y Capacitación Inicial</h3>
                    <p className="text-slate-500 text-sm mb-6 max-w-md">Domina tu plataforma y configura tu cuenta para operar al 100% desde el primer día.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-3">
                        <div className="h-10 w-10 rounded-xl bg-brand-navy text-white flex items-center justify-center">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-navy">Sellos (CSD)</p>
                          <p className="text-[10px] text-slate-400">Pendiente</p>
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-3">
                        <div className="h-10 w-10 rounded-xl bg-brand-navy text-white flex items-center justify-center">
                          <RefreshCw size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-navy">e.firma</p>
                          <p className="text-[10px] text-slate-400">Pendiente</p>
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col gap-3">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                          <CheckCircle2 size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-900">Perfil SAT</p>
                          <p className="text-[10px] text-emerald-600">Completado</p>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setIsSetupTrainingOpen(true)}
                      className="flex items-center gap-2 text-brand-navy font-bold text-sm hover:gap-3 transition-all"
                    >
                      Continuar configuración <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm relative overflow-hidden group cursor-pointer hover:border-brand-navy/20 transition-all" onClick={() => setIsTaxLocatorOpen(true)}>
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                    <Target size={120} />
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-[10px] font-bold uppercase tracking-widest mb-4">Herramienta Gratuita</span>
                    <h3 className="text-xl font-bold text-brand-navy mb-2">Localizador de Régimen Tributario</h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-6">
                      Identifica tu régimen ideal con nuestro test inteligente y optimiza tu carga fiscal desde hoy mismo.
                    </p>
                    <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                      Iniciar diagnóstico <ArrowRight size={16} />
                    </div>
                  </div>
                </div>

                <div className="bg-brand-navy text-white p-8 rounded-3xl shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                    <CloudDownload size={120} />
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-4">Vista Previa</span>
                    <h3 className="text-xl font-bold mb-2">Descarga de XML SAT</h3>
                    <p className="text-slate-400 text-xs leading-relaxed mb-6">
                      Nuestra plataforma automatiza este proceso conectándose directamente con las APIs del SAT y sistemas bancarios para ofrecerte control total en segundos.
                    </p>
                    <button 
                      onClick={() => setCurrentTab('vault')}
                      className="w-full py-3 bg-brand-gold text-brand-navy rounded-xl font-bold text-sm hover:bg-brand-gold/80 transition-all flex items-center justify-center gap-2"
                    >
                      <CloudDownload size={18} />
                      Sincronizar Ahora
                    </button>
                  </div>
                </div>
              </div>

              {/* Plan Specific Dashboard Content */}
              {packageId === 1 && <DashboardEsencial />}
              {packageId === 2 && <DashboardOperativo />}
              {packageId === 3 && <DashboardCumplimiento />}
              {packageId === 4 && <DashboardEstrategico />}
              {packageId === 5 && <DashboardCFO />}
            </div>
          ) : currentTab === 'invoicing' ? (
            <InvoicingModule />
          ) : currentTab === 'clients' ? (
            <ClientsModule />
          ) : currentTab === 'products' ? (
            <ProductsModule />
          ) : currentTab === 'expenses' ? (
            <ExpensesModule />
          ) : currentTab === 'vault' ? (
            <VaultModule />
          ) : currentTab === 'settings' ? (
            <SettingsModule />
          ) : currentTab === 'ai-assistant' ? (
            <AIAssistantModule />
          ) : currentTab === 'audit' ? (
            <AuditAIModule />
          ) : currentTab === 'auto-reconciliation' ? (
            <AutoReconciliationModule />
          ) : currentTab === 'validation' ? (
            <ProviderValidationModule />
          ) : currentTab === 'profitability' ? (
            <ProfitabilityModule />
          ) : currentTab === 'predictive' ? (
            <PredictiveAnalysisModule />
          ) : currentTab === 'payroll' ? (
            <SmartPayrollModule />
          ) : currentTab === 'multi-rfc' ? (
            <MultiCompanyModule />
          ) : currentTab === 'sessions' ? (
            <StrategicSessionsModule />
          ) : currentTab === 'cfo-ai' ? (
            <CFOVirtualAIModule />
          ) : currentTab === 'messaging' ? (
            <DirectMessagingModule />
          ) : currentTab === 'vip-support' ? (
            <VIPSupportModule />
          ) : currentTab === 'simulations' ? (
            <SimulationsModule />
          ) : (currentTab === 'stamping-pro') ? (
            <XMLManager />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-6">
                <Settings size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-navy">Módulo en Desarrollo</h3>
              <p className="text-slate-500 mt-2 max-w-sm">Estamos trabajando para traerte la mejor experiencia en esta sección. ¡Vuelve pronto!</p>
              <button 
                onClick={() => setCurrentTab('dashboard')}
                className="mt-8 bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
              >
                Volver al Panel Principal
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Buttons */}
      {packageId === 1 && currentTab === 'dashboard' && (
        <button className="fixed bottom-8 right-8 bg-brand-navy text-white h-16 w-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-30 group">
          <Plus size={32} />
          <span className="absolute right-full mr-4 bg-brand-navy text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Nueva Prefactura
          </span>
        </button>
      )}

      {packageId === 5 && (
        <button 
          onClick={() => setIsAIAssistantOpen(true)}
          className="fixed bottom-8 right-8 bg-brand-gold text-brand-navy h-16 w-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-30 group"
        >
          <Bot size={32} />
          <span className="absolute right-full mr-4 bg-brand-gold text-brand-navy px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Consultar CFO AI
          </span>
        </button>
      )}

      <CollectionsModal isOpen={isCollectionsOpen} onClose={() => setIsCollectionsOpen(false)} />
      <ProvidersModal isOpen={isProvidersOpen} onClose={() => setIsProvidersOpen(false)} />
      <InvoiceReaderModal isOpen={isInvoiceReaderOpen} onClose={() => setIsInvoiceReaderOpen(false)} />
      <ManualReconciliationModal isOpen={isManualReconciliationOpen} onClose={() => setIsManualReconciliationOpen(false)} />
      <TaxRegimeLocatorModal isOpen={isTaxLocatorOpen} onClose={() => setIsTaxLocatorOpen(false)} />
      <AIAssistantModal isOpen={isAIAssistantOpen} onClose={() => setIsAIAssistantOpen(false)} />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      <SetupTrainingModal isOpen={isSetupTrainingOpen} onClose={() => setIsSetupTrainingOpen(false)} packageId={packageId} />
    </div>
  );
}

function DashboardEsencial() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Facturas del Mes" 
          value="12" 
          trend="10 Timbradas / 2 Canc." 
          trendUp={null} 
          icon={<FileText className="text-brand-navy" />} 
        />
        <StatCard 
          title="Saldo Fiscal Estimado" 
          value="$45,000.00" 
          trend="Ingresos - Egresos" 
          trendUp={null} 
          icon={<DollarSign className="text-emerald-500" />} 
        />
        <StatCard 
          title="Timbres Disponibles" 
          value="48" 
          trend="Plan Esencial" 
          trendUp={null} 
          icon={<Zap className="text-brand-gold" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-brand-navy text-lg">Actividad Reciente</h3>
            <span className="text-xs font-bold text-slate-400 uppercase">Últimas 5 Facturas y Gastos</span>
          </div>
          <div className="space-y-4">
            <ActivityItem title="Factura #F-102" desc="Cliente: Tech Solutions (Timbrada)" amount="+$12,000" time="Hace 2h" type="income" />
            <ActivityItem title="Gasto: Renta" desc="Inmobiliaria RM" amount="-$8,500" time="Hace 5h" type="expense" />
            <ActivityItem title="Factura #F-101" desc="Cliente: Servicios Web (Timbrada)" amount="+$3,400" time="Ayer" type="income" />
            <ActivityItem title="Gasto: Luz" desc="CFE" amount="-$1,200" time="Ayer" type="expense" />
            <ActivityItem title="Factura #F-100" desc="Cliente: Consultoría (Timbrada)" amount="+$5,000" time="2 días" type="income" />
          </div>
        </div>
        <div className="bg-brand-navy text-white p-8 rounded-3xl flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles size={120} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Próximos Pasos</h3>
          <p className="text-slate-400 mb-6 text-sm">Completa estas tareas para optimizar tu gestión:</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="h-10 w-10 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-bold shadow-lg shadow-brand-gold/20 group-hover:scale-110 transition-transform">1</div>
              <div>
                <p className="font-bold text-sm">Carga tus CSD</p>
                <p className="text-xs text-slate-400">Habilita el timbrado oficial</p>
              </div>
              <ChevronRight size={16} className="ml-auto text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="h-10 w-10 rounded-xl bg-white/10 text-white flex items-center justify-center font-bold group-hover:bg-white/20 transition-colors">2</div>
              <div>
                <p className="font-bold text-sm">Conecta tu e.firma</p>
                <p className="text-xs text-slate-400">Descarga masiva de XML</p>
              </div>
              <ChevronRight size={16} className="ml-auto text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="h-10 w-10 rounded-xl bg-white/10 text-white flex items-center justify-center font-bold group-hover:bg-white/20 transition-colors">3</div>
              <div>
                <p className="font-bold text-sm">Primer Cliente</p>
                <p className="text-xs text-slate-400">Configura tu base de datos</p>
              </div>
              <ChevronRight size={16} className="ml-auto text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex items-center gap-4">
          <ShieldAlert className="text-amber-500 shrink-0" />
          <p className="text-xs text-amber-900 font-medium">Facturas por vencer: <strong>3 pendientes</strong> de pago.</p>
        </div>
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-center gap-4">
          <RefreshCw className="text-blue-500 shrink-0" />
          <p className="text-xs text-blue-900 font-medium">XML por descargar: <strong>12 comprobantes</strong> nuevos en el SAT.</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-4">
          <CheckCircle2 className="text-emerald-500 shrink-0" />
          <p className="text-xs text-emerald-900 font-medium">Perfil SAT: <strong>Correcto</strong> (RESICO).</p>
        </div>
      </div>
    </div>
  );
}

function DashboardOperativo() {
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-brand-navy">Ahorra 20 horas al mes automatizando la captura</h3>
          <p className="text-sm text-slate-500">Tu operación está fluyendo un 15% más rápido que el mes pasado.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-xs text-slate-400 font-bold uppercase">Timbres Consumidos</p>
            <p className="text-lg font-bold text-brand-navy">125 / 500</p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
            <Zap size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Cobranza Pendiente" value="$145,000" trend="5 Clientes" trendUp={null} icon={<DollarSign className="text-emerald-500" />} />
        <StatCard title="Facturas por Pagar" value="$32,400" trend="8 Proveedores" trendUp={null} icon={<Truck className="text-rose-500" />} />
        <StatCard title="OCR Procesados" value="28" trend="Tickets escaneados" trendUp={true} icon={<ScanLine className="text-brand-navy" />} />
        <StatCard title="Conciliación Manual" value="65%" trend="Cotejado" trendUp={null} icon={<RefreshCw className="text-blue-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-brand-navy text-lg">Facturación vs Cobranza</h3>
            <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5"><div className="h-2 w-2 bg-slate-200 rounded-full" /> Emitido</div>
              <div className="flex items-center gap-1.5"><div className="h-2 w-2 bg-brand-navy rounded-full" /> Cobrado</div>
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-4">
            {[70, 85, 60, 95, 80, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col gap-1">
                <div className="w-full bg-slate-50 rounded-t-lg h-full relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-200" style={{ height: `${h}%` }} />
                  <div className="absolute bottom-0 w-full bg-brand-navy" style={{ height: `${h * 0.75}%` }} />
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">{['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'][i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-brand-navy text-lg mb-6">Alertas de Cobranza</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100">
              <p className="text-xs text-rose-900 font-bold">Global Corp</p>
              <p className="text-sm text-rose-700">Saldo vencido &gt; 30 días: <strong>$12,500</strong></p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
              <p className="text-xs text-amber-900 font-bold">Retail MX</p>
              <p className="text-sm text-amber-700">Vence hoy: <strong>$8,900</strong></p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-900 font-bold">OCR Reciente</p>
              <p className="text-sm text-slate-700">Ticket Gasolinera: <strong>$850</strong> (Procesado)</p>
            </div>
          </div>
          <button className="w-full mt-6 py-3 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-navy/90 transition-all">Ver Todos los Proveedores</button>
        </div>
      </div>
    </div>
  );
}

function DashboardCumplimiento() {
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-brand-navy mb-2">Cero errores ante el SAT</h3>
        <p className="text-sm text-slate-500">Auditoría preventiva activa. Tu cumplimiento es del 98%.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Auditoría Preventiva IA</h4>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-bold text-xl">98</div>
            <div>
              <p className="text-lg font-bold text-brand-navy">Semáforo Verde</p>
              <p className="text-xs text-slate-400">Sin discrepancias detectadas</p>
            </div>
          </div>
        </div>
        <StatCard title="Conciliación Automática" value="92%" trend="Vinculado" trendUp={true} icon={<Activity className="text-brand-navy" />} />
        <StatCard title="Validación Proveedores" value="100%" trend="RFCs Válidos" trendUp={true} icon={<FileCheck className="text-emerald-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-brand-navy text-lg mb-6">Alertas de Riesgos</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-4">
              <ShieldAlert className="text-rose-500 shrink-0" />
              <div>
                <p className="text-sm text-rose-900 font-bold">Ingresos no declarados</p>
                <p className="text-xs text-rose-700">Se detectó un depósito de $15,000 sin factura vinculada.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-center gap-4">
              <ShieldQuestion className="text-amber-500 shrink-0" />
              <div>
                <p className="text-sm text-amber-900 font-bold">Proveedor con RFC inválido</p>
                <p className="text-xs text-amber-700">RFC: ABC123456XYZ no se encuentra en la lista LCO.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-brand-navy text-lg mb-4">Capacitación Recomendada</h3>
          <div className="aspect-video bg-slate-100 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden group cursor-pointer">
            <img src="https://picsum.photos/seed/tax/800/450" alt="Video" className="absolute inset-0 object-cover opacity-60 group-hover:scale-105 transition-transform" />
            <div className="h-14 w-14 rounded-full bg-brand-navy text-white flex items-center justify-center relative z-10 shadow-xl group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors">
              <Zap size={28} />
            </div>
          </div>
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-bold text-brand-navy">Siguiente video: Cómo evitar multas por CFDI 4.0</h4>
              <p className="text-xs text-slate-500 mt-1">Duración: 12 min • Nivel: Cumplimiento</p>
            </div>
            <GraduationCap className="text-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardEstrategico() {
  return (
    <div className="space-y-8">
      <div className="bg-brand-navy text-white p-6 rounded-3xl flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">De los datos a las decisiones</h3>
          <p className="text-sm text-slate-400">Plan Estratégico: Análisis de rentabilidad y proyecciones activas.</p>
        </div>
        <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
          <Building2 size={18} className="text-brand-gold" />
          <span className="text-sm font-bold">Multiempresa: 3 RFCs Activos</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Margen Utilidad Neta" value="24.5%" trend="+2.1% vs mes ant." trendUp={true} icon={<BarChart3 className="text-emerald-500" />} />
        <StatCard title="Punto de Equilibrio" value="$85,000" trend="Ventas necesarias" trendUp={null} icon={<Target className="text-brand-gold" />} />
        <StatCard title="Flujo Proyectado (30d)" value="$156,000" trend="Estimado" trendUp={true} icon={<LineChart className="text-blue-500" />} />
        <StatCard title="Costo de Nómina" value="$42,300" trend="ISR/IMSS Retenido" trendUp={null} icon={<Users className="text-brand-navy" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-brand-navy text-lg mb-6">Análisis Predictivo de Ingresos</h3>
          <div className="h-64 relative">
            <div className="absolute inset-0 flex items-end justify-between px-4">
              {[30, 45, 40, 60, 55, 75, 80, 70, 90, 85, 95, 100].map((h, i) => (
                <div key={i} className="w-2 bg-brand-navy/10 rounded-full" style={{ height: `${h}%` }} />
              ))}
            </div>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                d="M 0 80 Q 25 60 50 50 T 100 20" 
                fill="none" 
                stroke="#0F172A" 
                strokeWidth="2" 
              />
              <path d="M 0 80 Q 25 60 50 50 T 100 20" fill="none" stroke="#0F172A" strokeWidth="8" strokeOpacity="0.05" />
            </svg>
          </div>
          <div className="mt-4 flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Histórico</span>
            <span>Proyección Futura</span>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-brand-navy text-sm mb-4">Próxima Sesión Estratégica</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-brand-navy">15 de Julio, 10:00 AM</p>
                <p className="text-xs text-slate-500">Lic. Roberto Méndez</p>
              </div>
            </div>
            <button className="w-full py-2 text-brand-navy border border-brand-navy rounded-lg text-xs font-bold hover:bg-brand-navy hover:text-white transition-all">Ver Enlace de Reunión</button>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-brand-navy text-sm mb-4">Resumen de Nómina</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Costo Total</span>
                <span className="font-bold text-brand-navy">$42,300</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">ISR Retenido</span>
                <span className="font-bold text-rose-500">$6,450</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Próximo Pago</span>
                <span className="font-bold text-brand-navy">15 de Jun</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardCFO() {
  return (
    <div className="space-y-8">
      <div className="bg-brand-navy text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-12 w-12 rounded-xl bg-brand-gold flex items-center justify-center text-brand-navy">
              <Bot size={28} />
            </div>
            <h3 className="text-xl font-bold">Tu contador en el bolsillo, siempre activo</h3>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <p className="text-brand-gold font-bold text-xs uppercase tracking-widest mb-2">Insights de Gemini AI</p>
            <p className="text-lg leading-relaxed">
              "Ahorra <span className="text-brand-gold font-bold">$12,400</span> en impuestos este trimestre si reinviertes tus utilidades en activos fijos antes del cierre. En 3 meses tendrás un problema de liquidez si continúa la tendencia de gastos operativos."
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard title="Ahorro Fiscal Proyectado" value="$34,500" trend="Recomendado" trendUp={true} icon={<Zap className="text-brand-gold" />} />
            <StatCard title="Estado del Contador" value="En Línea" trend="Respuesta < 15min" trendUp={null} icon={<Headphones className="text-emerald-500" />} />
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-brand-navy text-lg mb-6">Simulaciones Estratégicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-navy transition-all cursor-pointer group">
                <p className="font-bold text-brand-navy group-hover:text-brand-gold transition-colors">¿Qué pasa si aumento ventas 20%?</p>
                <p className="text-xs text-slate-500 mt-1">Impacto en utilidad y flujo de caja.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-navy transition-all cursor-pointer group">
                <p className="font-bold text-brand-navy group-hover:text-brand-gold transition-colors">Cambio de Régimen Fiscal</p>
                <p className="text-xs text-slate-500 mt-1">Ahorro proyectado por cambio a RESICO.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-brand-navy text-lg">Mensajería Directa</h3>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar mb-4">
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><Users size={14} /></div>
              <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none text-xs text-slate-700">
                Hola, revisé tu reporte de mayo. Tenemos una oportunidad de deducción en el rubro de viáticos.
              </div>
            </div>
            <div className="flex gap-3 flex-row-reverse">
              <div className="h-8 w-8 rounded-full bg-brand-navy flex items-center justify-center text-white"><Users size={14} /></div>
              <div className="bg-brand-navy p-3 rounded-2xl rounded-tr-none text-xs text-white">
                Excelente, ¿qué documentos necesito adjuntar para validarlo?
              </div>
            </div>
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><Users size={14} /></div>
              <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none text-xs text-slate-700">
                Solo los XML de transporte y hospedaje. Yo me encargo del resto.
              </div>
            </div>
          </div>
          <div className="relative">
            <input type="text" placeholder="Escribe a tu equipo contable..." className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:border-brand-navy transition-all" />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-brand-navy text-white rounded-lg flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all">
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  expanded?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false, expanded = true, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium overflow-hidden whitespace-nowrap ${active ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
    >
      <div className="shrink-0">{icon}</div>
      <motion.span
        animate={{ opacity: expanded ? 1 : 0, x: expanded ? 0 : -10 }}
        className="text-sm"
      >
        {label}
      </motion.span>
    </button>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean | null;
  icon: React.ReactNode;
}

function StatCard({ title, value, trend, trendUp, icon }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-50 rounded-xl">{icon}</div>
        {trendUp !== null && (
          <span className={`text-xs font-bold ${trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend}
          </span>
        )}
        {trendUp === null && <span className="text-[10px] font-bold text-slate-400 uppercase">{trend}</span>}
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h4 className="text-2xl font-bold text-brand-navy mt-1">{value}</h4>
    </div>
  );
}

interface ActivityItemProps {
  title: string;
  desc: string;
  amount: string;
  time: string;
  type: 'income' | 'expense' | 'info';
}

function ActivityItem({ title, desc, amount, time, type }: ActivityItemProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`h-2 w-2 rounded-full ${type === 'income' ? 'bg-emerald-500' : type === 'expense' ? 'bg-rose-500' : 'bg-blue-500'}`} />
        <div>
          <p className="text-sm font-bold text-brand-navy">{title}</p>
          <p className="text-xs text-slate-400">{desc}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-sm font-bold ${type === 'income' ? 'text-emerald-500' : type === 'expense' ? 'text-rose-500' : 'text-brand-navy'}`}>
          {amount}
        </p>
        <p className="text-[10px] text-slate-400 font-medium">{time}</p>
      </div>
    </div>
  );
}
