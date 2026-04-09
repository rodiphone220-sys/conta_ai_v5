import React, { useState, useRef, useEffect } from "react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  MessageSquare, 
  Zap, 
  FileText, 
  Search, 
  Brain,
  History,
  Lightbulb,
  ArrowRight,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";

export function AIAssistantModule() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '¡Hola! Soy tu asistente fiscal inteligente. Puedo ayudarte a generar borradores de facturas, analizar tus gastos o resolver dudas sobre el SAT. ¿En qué puedo apoyarte hoy?' }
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
          systemInstruction: "Eres un asistente fiscal experto para México. Ayudas con temas del SAT, CFDI 4.0, facturación, gastos y contabilidad. Tus respuestas deben ser profesionales, precisas y amigables. Si te piden generar una factura, explica los campos necesarios. Siempre advierte que la IA puede cometer errores y que deben verificar los datos fiscales."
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
    <div className="h-[calc(100vh-12rem)] flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Asistente IA Fiscal</h2>
          <p className="text-slate-500 mt-1">Generación de XML/PDF, análisis de datos y consultoría inteligente.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-brand-gold/10 px-4 py-2 rounded-xl border border-brand-gold/20">
          <Sparkles size={18} className="text-brand-gold" />
          <span className="text-sm font-bold text-brand-navy">Gemini Pro 1.5 Activo</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-200 flex flex-col overflow-hidden shadow-sm">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar" ref={scrollRef}>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.role === 'assistant' ? 'bg-brand-navy text-white' : 'bg-brand-gold text-brand-navy'
                }`}>
                  {msg.role === 'assistant' ? <Bot size={20} /> : <MessageSquare size={20} />}
                </div>
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === 'assistant' ? 'bg-slate-50 text-slate-700 rounded-tl-none' : 'bg-brand-navy text-white rounded-tr-none'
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
                <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-brand-navy" />
                  <span className="text-xs text-slate-500 font-medium">Pensando...</span>
                </div>
              </motion.div>
            )}
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ej: Genera una factura para Tech Solutions por $12,000 de consultoría..." 
                className="w-full pl-6 pr-14 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all shadow-sm"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-brand-navy text-white rounded-xl flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">
              La IA puede cometer errores. Siempre verifica los datos fiscales antes de timbrar.
            </p>
          </div>
        </div>

        {/* Suggestions & Tools */}
        <div className="w-full lg:w-80 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="bg-brand-navy text-white p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Brain size={80} />
            </div>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Lightbulb size={18} className="text-brand-gold" />
              Sugerencias IA
            </h3>
            <div className="space-y-3">
              <button 
                onClick={() => handleSend("Generar borrador XML")}
                className="w-full text-left p-3 bg-white/5 border border-white/10 rounded-xl text-xs hover:bg-white/10 transition-all flex items-center justify-between group"
              >
                Generar borrador XML
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button 
                onClick={() => handleSend("Analizar discrepancias")}
                className="w-full text-left p-3 bg-white/5 border border-white/10 rounded-xl text-xs hover:bg-white/10 transition-all flex items-center justify-between group"
              >
                Analizar discrepancias
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button 
                onClick={() => handleSend("Resumen fiscal semanal")}
                className="w-full text-left p-3 bg-white/5 border border-white/10 rounded-xl text-xs hover:bg-white/10 transition-all flex items-center justify-between group"
              >
                Resumen fiscal semanal
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-brand-navy text-sm mb-4 flex items-center gap-2">
              <History size={16} />
              Historial Reciente
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                  <FileText size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Borrador Factura F-103</p>
                  <p className="text-[10px] text-slate-400">Hace 2 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                  <Search size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Análisis de Gastos Marzo</p>
                  <p className="text-[10px] text-slate-400">Ayer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
