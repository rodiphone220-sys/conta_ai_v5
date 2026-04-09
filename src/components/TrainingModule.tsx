import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  PlayCircle, 
  BookOpen, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Users, 
  ChevronRight, 
  X,
  FileText,
  Bot,
  Target,
  Settings,
  Upload,
  Link,
  Video
} from "lucide-react";
import { APP_CONTENT } from "../constants";

interface TrainingModuleProps {
  packageId: number;
}

export function TrainingModule({ packageId }: TrainingModuleProps) {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'training' | 'config'>('training');

  const getLessonsByPlan = () => {
    const baseLessons = [
      {
        id: 1,
        title: "Configuración de Sellos (CSD)",
        desc: "Aprende a cargar tus sellos para facturar legalmente.",
        content: "Los Certificados de Sello Digital son archivos .cer y .key que el SAT te otorga. Sin ellos no puedes timbrar facturas. En esta lección te enseñamos cómo subirlos de forma segura.",
        icon: <ShieldCheck className="text-brand-gold" />,
        duration: "5 min"
      },
      {
        id: 2,
        title: "Sincronización SAT",
        desc: "Conecta tu e.firma para descargar tu historial.",
        content: "Al conectar tu e.firma, nuestra IA descarga automáticamente tus facturas de los últimos 5 años para crear tu historial financiero.",
        icon: <Zap className="text-brand-gold" />,
        duration: "3 min"
      }
    ];

    if (packageId >= 2) {
      baseLessons.push({
        id: 3,
        title: "Tu Primera Factura CFDI 4.0",
        desc: "Guía paso a paso para emitir facturas profesionales.",
        content: "Aprende a llenar los campos requeridos por el SAT: Uso de CFDI, Regímenes y Claves de Producto/Servicio.",
        icon: <FileText className="text-brand-gold" />,
        duration: "8 min"
      });
    }

    if (packageId >= 3) {
      baseLessons.push({
        id: 4,
        title: "Auditoría Preventiva AI",
        desc: "Cómo detectar errores antes que el SAT.",
        content: "Nuestra IA revisa discrepancias entre tus depósitos y facturas emitidas. Aprende a leer las alertas de riesgo.",
        icon: <ShieldCheck className="text-brand-gold" />,
        duration: "10 min"
      });
    }

    if (packageId >= 4) {
      baseLessons.push({
        id: 5,
        title: "Gestión de Nómina",
        desc: "Timbrado de recibos y cálculo de impuestos.",
        content: "Configura tus empleados y genera recibos de nómina con cálculos automáticos de ISR e IMSS.",
        icon: <Users className="text-brand-gold" />,
        duration: "12 min"
      });
    }

    if (packageId >= 5) {
      baseLessons.push({
        id: 6,
        title: "Estrategia con CFO Virtual",
        desc: "Uso avanzado de IA para decisiones financieras.",
        content: "Aprende a realizar simulaciones de inversión y proyecciones de flujo con Gemini Pro.",
        icon: <Bot className="text-brand-gold" />,
        duration: "15 min"
      });
    }

    return baseLessons;
  };

  const lessons = getLessonsByPlan();

  const configSteps = [
    {
      id: 'csd',
      title: "Carga de Sellos Digitales (CSD)",
      desc: "Indispensable para emitir facturas.",
      status: "pending",
      icon: <Upload size={20} />
    },
    {
      id: 'efirma',
      title: "Conexión e.firma",
      desc: "Para sincronización automática con el SAT.",
      status: "pending",
      icon: <Link size={20} />
    },
    {
      id: 'tour',
      title: "Tour Personalizado",
      desc: "Videollamada de inducción 1 a 1.",
      status: "pending",
      icon: <Video size={20} />
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Configuración y Capacitación Inicial</h2>
          <p className="text-slate-500 mt-1">Domina tu plataforma y configura tu cuenta para operar al 100%.</p>
        </div>
        
        <div className="flex p-1 bg-slate-100 rounded-2xl">
          <button 
            onClick={() => setActiveTab('training')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'training' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'
            }`}
          >
            <BookOpen size={16} />
            Capacitación
          </button>
          <button 
            onClick={() => setActiveTab('config')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'config' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'
            }`}
          >
            <Settings size={16} />
            Configuración
          </button>
        </div>
      </div>

      {activeTab === 'training' ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson, i) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedLesson(i)}
              className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 transition-all hover:border-brand-navy hover:shadow-xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-white">
                {lesson.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-navy">{lesson.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {lesson.desc}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{lesson.duration}</span>
                <div className="flex items-center gap-1 text-xs font-bold text-brand-navy opacity-0 transition-opacity group-hover:opacity-100">
                  Iniciar <PlayCircle size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-brand-navy text-white p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-10 -mt-10 h-40 w-40 rounded-full bg-brand-gold/10 blur-2xl" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold">Progreso de Configuración</h3>
              <p className="text-slate-400 mt-1">Completa estos pasos para activar todas las funciones de tu plan.</p>
              <div className="mt-8 h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-brand-gold w-1/3 transition-all" />
              </div>
              <p className="mt-3 text-xs font-bold text-brand-gold uppercase tracking-widest">33% Completado</p>
            </div>
          </div>

          <div className="grid gap-4">
            {configSteps.map((step, i) => (
              <div key={step.id} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-navy transition-all group">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">{step.title}</h4>
                    <p className="text-sm text-slate-500">{step.desc}</p>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-xl border-2 border-brand-navy text-brand-navy font-bold text-sm hover:bg-brand-navy hover:text-white transition-all">
                  Configurar
                </button>
              </div>
            ))}
          </div>

          <div className="p-8 bg-brand-gold/5 rounded-3xl border border-brand-gold/20 flex flex-col md:flex-row items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-brand-gold text-brand-navy flex items-center justify-center shrink-0">
              <Video size={32} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="font-bold text-brand-navy text-lg">¿Necesitas ayuda personalizada?</h4>
              <p className="text-slate-600">Tu plan incluye una sesión de 30 min con un experto para dejar todo listo.</p>
            </div>
            <button className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all whitespace-nowrap">
              Agendar Sesión
            </button>
          </div>
        </div>
      )}

      {/* Lesson Modal */}
      <AnimatePresence>
        {selectedLesson !== null && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLesson(null)}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl max-h-[calc(100vh-2rem)] flex flex-col"
            >
              <div className="bg-brand-navy p-8 text-white">
                <button 
                  onClick={() => setSelectedLesson(null)}
                  className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-white/60 transition-colors hover:bg-white/20 hover:text-white"
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-gold">
                    {lessons[selectedLesson].icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">Lección {selectedLesson + 1}</span>
                </div>
                <h3 className="text-3xl font-bold">{lessons[selectedLesson].title}</h3>
              </div>
              
              <div className="p-8 overflow-y-auto flex-1">
                <div className="aspect-video w-full rounded-2xl bg-slate-100 flex items-center justify-center mb-8 relative group cursor-pointer overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/lesson${selectedLesson}/800/450`} 
                    alt="Video Thumbnail" 
                    className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform group-hover:scale-105"
                  />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="h-20 w-20 rounded-full bg-brand-navy/90 text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                      <PlayCircle size={40} />
                    </div>
                    <span className="text-sm font-bold text-brand-navy bg-white px-4 py-2 rounded-full shadow-lg">Reproducir Video Tutorial</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-brand-navy">¿Qué aprenderás?</h4>
                  <p className="text-slate-600 leading-relaxed">
                    {lessons[selectedLesson].content}
                  </p>
                </div>

                <div className="mt-10 flex gap-4">
                  <button className="flex-1 rounded-xl bg-brand-navy py-4 font-bold text-white transition-all hover:bg-slate-800">
                    Marcar como Completada
                  </button>
                  <button className="rounded-xl border border-slate-200 px-6 py-4 font-bold text-slate-600 hover:bg-slate-50">
                    Descargar Guía PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
