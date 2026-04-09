import React, { useState, useRef, useEffect } from "react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  MessageSquare, 
  X,
  Loader2,
  Brain,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Target
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIAssistantModal({ isOpen, onClose }: AIAssistantModalProps) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '¡Hola! Soy tu Asistente IA Fiscal. Estoy aquí para resolver tus dudas sobre las funciones de la app, reglamentaciones del SAT, leyes fiscales y tu régimen tributario. ¿En qué puedo ayudarte hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isLoading) return;
    
    const userMessage = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: messageText }] }
        ],
        config: {
          systemInstruction: `Eres un asistente fiscal experto integrado en la aplicación "CONTA App Pro". 
          Tus responsabilidades principales son:
          1. Explicar las funciones de la aplicación (Facturación, Bóveda Fiscal, Lector de Facturas, Conciliación, etc.).
          2. Responder dudas sobre reglamentaciones y leyes del SAT (CFDI 4.0, plazos de cancelación, deducciones autorizadas).
          3. Orientar sobre regímenes fiscales (RESICO, Actividad Empresarial, Persona Moral).
          4. Ayudar con procesos contables básicos dentro de la plataforma.
          
          Tus respuestas deben ser profesionales, precisas y amigables. 
          Siempre advierte que la IA puede cometer errores y que para decisiones críticas deben consultar con su contador asignado en la plataforma.`
        }
      });

      const aiText = response.text || "Lo siento, no pude procesar tu solicitud en este momento.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Hubo un error al conectar con mi cerebro digital. Por favor, intenta de nuevo más tarde." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-4xl h-[80vh] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 flex flex-col lg:flex-row"
          >
            {/* Sidebar with Info */}
            <div className="hidden lg:flex w-80 bg-brand-navy p-8 text-white flex-col">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-brand-gold p-2 rounded-xl">
                  <Bot size={24} className="text-brand-navy" />
                </div>
                <h3 className="text-xl font-bold">Asistente IA</h3>
              </div>
              
              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-3">Capacidades</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs">
                      <ShieldCheck size={14} className="text-emerald-400" />
                      <span>Leyes y Reglamentos SAT</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <Target size={14} className="text-blue-400" />
                      <span>Optimización de Régimen</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <BookOpen size={14} className="text-amber-400" />
                      <span>Guía de Funciones App</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-3">Preguntas Frecuentes</h4>
                  <div className="space-y-2">
                    {[
                      "¿Cómo cancelo una factura?",
                      "¿Qué gastos son deducibles?",
                      "¿Cómo funciona el lector IA?",
                      "Diferencia entre RESICO y PFAE"
                    ].map((q, i) => (
                      <button 
                        key={i}
                        onClick={() => handleSend(q)}
                        className="w-full text-left p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] transition-all flex items-center justify-between group"
                      >
                        {q}
                        <ArrowRight size={10} className="opacity-0 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <Sparkles size={12} className="text-brand-gold" />
                  <span>Potenciado por Gemini Pro</span>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-slate-50 relative">
              <button 
                onClick={onClose} 
                className="absolute right-6 top-6 p-2 hover:bg-slate-200 rounded-full transition-colors z-10 lg:hidden"
              >
                <X size={20} className="text-slate-400" />
              </button>
              
              <div className="p-6 border-b border-slate-200 bg-white flex items-center justify-between lg:hidden">
                <div className="flex items-center gap-3">
                  <Bot size={20} className="text-brand-navy" />
                  <h3 className="font-bold text-brand-navy">Asistente IA</h3>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar" ref={scrollRef}>
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      msg.role === 'assistant' ? 'bg-brand-navy text-white' : 'bg-brand-gold text-brand-navy'
                    }`}>
                      {msg.role === 'assistant' ? <Bot size={20} /> : <MessageSquare size={20} />}
                    </div>
                    <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                      msg.role === 'assistant' ? 'bg-white text-slate-700 rounded-tl-none' : 'bg-brand-navy text-white rounded-tr-none'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4"
                  >
                    <div className="h-10 w-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                      <Bot size={20} className="animate-pulse" />
                    </div>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-none flex items-center gap-2 shadow-sm">
                      <Loader2 size={16} className="animate-spin text-brand-navy" />
                      <span className="text-xs text-slate-500 font-medium">Consultando leyes y reglamentos...</span>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="p-6 bg-white border-t border-slate-200">
                <div className="relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Pregunta sobre el SAT, tu régimen o funciones de la app..." 
                    className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all"
                  />
                  <button 
                    onClick={() => handleSend()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-brand-navy text-white rounded-xl flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all shadow-lg shadow-brand-navy/20"
                  >
                    <Send size={18} />
                  </button>
                </div>
                <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">
                  Información fiscal generada por IA. Para decisiones críticas, consulta a tu contador.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
