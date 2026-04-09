import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Paperclip, 
  Search, 
  MoreVertical, 
  User, 
  CheckCheck, 
  Image as ImageIcon, 
  FileText,
  Phone,
  Video,
  Info,
  Circle
} from "lucide-react";

export function DirectMessagingModule() {
  const [message, setMessage] = useState("");
  
  const contacts = [
    { id: 1, name: 'Lic. Roberto Méndez', role: 'Asesor Fiscal Senior', status: 'online', lastMsg: 'Hola, ya revisé tu declaración...', time: '10:30 AM', unread: 2 },
    { id: 2, name: 'C.P. Elena Torres', role: 'Especialista en Nómina', status: 'offline', lastMsg: 'Los recibos están listos.', time: 'Ayer', unread: 0 },
    { id: 3, name: 'Soporte VIP', role: 'Concierge Fiscal', status: 'online', lastMsg: '¿En qué más puedo ayudarte?', time: 'Ayer', unread: 0 },
  ];

  const messages = [
    { id: 1, sender: 'expert', text: 'Hola Rodrigo, he terminado de analizar tu reporte de rentabilidad del Q2.', time: '10:25 AM' },
    { id: 2, sender: 'expert', text: 'Detecté una oportunidad de optimización en tus retenciones de ISR.', time: '10:26 AM' },
    { id: 3, sender: 'user', text: 'Excelente Roberto. ¿Qué cambios sugieres realizar?', time: '10:28 AM' },
    { id: 4, sender: 'expert', text: 'Principalmente ajustar el esquema de pagos provisionales. Te adjunto el documento con la propuesta.', time: '10:30 AM' },
  ];

  return (
    <div className="h-[calc(100vh-12rem)] flex bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/50">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-brand-navy mb-4">Mensajería</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar chat..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-brand-navy"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <button 
              key={contact.id}
              className={`w-full p-4 flex items-center gap-4 hover:bg-white transition-all border-l-4 ${contact.id === 1 ? 'border-brand-navy bg-white' : 'border-transparent'}`}
            >
              <div className="relative">
                <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-brand-navy font-bold">
                  {contact.name.split(' ').map(n => n[0]).join('')}
                </div>
                {contact.status === 'online' && (
                  <div className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border-2 border-white rounded-full" />
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-bold text-brand-navy truncate">{contact.name}</p>
                  <span className="text-[10px] text-slate-400 font-bold">{contact.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{contact.lastMsg}</p>
              </div>
              {contact.unread > 0 && (
                <div className="h-5 w-5 rounded-full bg-brand-gold text-brand-navy text-[10px] font-bold flex items-center justify-center">
                  {contact.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold">
              RM
            </div>
            <div>
              <p className="font-bold text-brand-navy">Lic. Roberto Méndez</p>
              <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
                <Circle size={8} className="fill-emerald-500" /> En línea
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-brand-navy hover:bg-slate-50 rounded-xl transition-all">
              <Phone size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-brand-navy hover:bg-slate-50 rounded-xl transition-all">
              <Video size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-brand-navy hover:bg-slate-50 rounded-xl transition-all">
              <Info size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-brand-navy hover:bg-slate-50 rounded-xl transition-all">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
          <div className="flex justify-center">
            <span className="px-4 py-1 bg-slate-100 text-slate-400 text-[10px] font-bold rounded-full uppercase tracking-widest">Hoy</span>
          </div>
          
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-brand-navy text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                  {msg.time}
                  {msg.sender === 'user' && <CheckCheck size={12} className="text-emerald-500" />}
                </div>
              </div>
            </div>
          ))}

          {/* Attachment Example */}
          <div className="flex justify-start">
            <div className="max-w-[70%] bg-white p-4 rounded-2xl border border-slate-100 shadow-sm rounded-tl-none">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="h-10 w-10 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-brand-navy truncate">Propuesta_Optimizacion_Fiscal.pdf</p>
                  <p className="text-[10px] text-slate-400">1.2 MB • PDF</p>
                </div>
                <button className="text-brand-navy hover:text-brand-gold transition-colors">
                  <FileText size={18} />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 font-bold mt-2">10:31 AM</p>
            </div>
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-1 px-2">
              <button className="p-2 text-slate-400 hover:text-brand-navy transition-all">
                <Paperclip size={20} />
              </button>
              <button className="p-2 text-slate-400 hover:text-brand-navy transition-all">
                <ImageIcon size={20} />
              </button>
            </div>
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe un mensaje..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 py-2"
            />
            <button className="h-10 w-10 rounded-xl bg-brand-navy text-white flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
