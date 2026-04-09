import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Receipt, 
  Building2, 
  Tag, 
  DollarSign, 
  ShieldCheck, 
  CheckCircle2,
  Loader2,
  Calendar,
  FileText,
  Plus,
  Camera,
  Upload,
  AlertCircle,
  Brain,
  Sparkles
} from "lucide-react";
import { GoogleGenAI, Type } from "@google/genai";

interface NewExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (expense: any) => void;
}

export function NewExpenseForm({ isOpen, onClose, onSuccess }: NewExpenseFormProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [step, setStep] = useState<'form' | 'success' | 'ocr_result'>('form');
  const [ocrAnalysis, setOcrAnalysis] = useState<any>(null);
  const [formData, setFormData] = useState({
    provider: '',
    rfc: '',
    concept: '',
    category: 'Insumos',
    date: new Date().toISOString().split('T')[0],
    total: ''
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        await performOCR(base64Data);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error reading file:", error);
      setIsScanning(false);
    }
  };

  const performOCR = async (base64Image: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: 'user',
            parts: [
              { text: "Analiza este ticket de compra para un negocio en México. Extrae: Proveedor, RFC del emisor, Concepto principal, Fecha (YYYY-MM-DD), y Total. Además, basándote en que el usuario está en el Régimen Simplificado de Confianza (RESICO) o General de Ley, determina si este gasto es deducible (libre de pago de impuestos) o si aplica para reembolso. Explica brevemente por qué según las reglas del SAT." },
              { inlineData: { data: base64Image, mimeType: "image/jpeg" } }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              provider: { type: Type.STRING },
              rfc: { type: Type.STRING },
              concept: { type: Type.STRING },
              date: { type: Type.STRING },
              total: { type: Type.NUMBER },
              isDeductible: { type: Type.BOOLEAN },
              fiscalAdvice: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["provider", "rfc", "concept", "date", "total", "isDeductible", "fiscalAdvice"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      setOcrAnalysis(result);
      setFormData({
        provider: result.provider || '',
        rfc: result.rfc || '',
        concept: result.concept || '',
        category: result.category || 'Insumos',
        date: result.date || new Date().toISOString().split('T')[0],
        total: result.total?.toString() || ''
      });
      setStep('ocr_result');
    } catch (error) {
      console.error("OCR Error:", error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    // Simulate API saving process
    setTimeout(() => {
      setIsSaving(false);
      setStep('success');
      onSuccess({
        id: Date.now(),
        provider: formData.provider || 'PROVEEDOR ESTRATÉGICO S.A.',
        rfc: formData.rfc || 'PES240409XYZ',
        concept: formData.concept || 'Compra de Insumos de Oficina',
        total: parseFloat(formData.total) || 0,
        date: formData.date,
        category: formData.category,
        status: 'Pagado'
      });
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col"
          >
            {/* Header */}
            <div className="bg-brand-navy p-6 text-white relative">
              <button 
                onClick={onClose}
                className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-rose-500 p-2 rounded-xl">
                  <Receipt size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Registrar Nuevo Gasto</h3>
                  <p className="text-rose-400 text-xs font-bold tracking-wider uppercase">Control de Egresos Fiscales</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 bg-white/5 p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span className="text-xs font-medium">Validación XML: <span className="text-emerald-400">Activa</span></span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-slate-400" />
                  <span className="text-xs font-medium">Deducible: <span className="text-white">Sí</span></span>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              {step === 'form' ? (
                <div className="space-y-8">
                  {/* OCR Scanner Section */}
                  <div className="bg-brand-navy/5 border-2 border-dashed border-brand-navy/20 rounded-3xl p-6 text-center">
                    <input 
                      type="file" 
                      accept="image/*" 
                      capture="environment"
                      id="ticket-upload"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    {isScanning ? (
                      <div className="flex flex-col items-center py-4">
                        <Loader2 className="animate-spin text-brand-navy mb-4" size={40} />
                        <p className="font-bold text-brand-navy">Escaneando Ticket con IA...</p>
                        <p className="text-xs text-slate-400 mt-1">Analizando validez fiscal ante el SAT</p>
                      </div>
                    ) : (
                      <label htmlFor="ticket-upload" className="cursor-pointer flex flex-col items-center py-4 group">
                        <div className="h-16 w-16 bg-brand-navy text-brand-gold rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                          <Camera size={32} />
                        </div>
                        <p className="font-bold text-brand-navy">Escanear Ticket o Factura</p>
                        <p className="text-xs text-slate-400 mt-1">Sube una foto para auto-completar y analizar</p>
                      </label>
                    )}
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                    <div className="relative flex justify-center text-[10px] uppercase font-bold"><span className="bg-white px-4 text-slate-400">O ingresa manualmente</span></div>
                  </div>

                  <form onSubmit={handleSave} className="space-y-8">
                    {/* Provider Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Building2 size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Proveedor</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Nombre o Razón Social</label>
                          <input 
                            type="text" 
                            value={formData.provider}
                            onChange={(e) => setFormData({...formData, provider: e.target.value})}
                            placeholder="Nombre del proveedor"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">RFC</label>
                          <input 
                            type="text" 
                            value={formData.rfc}
                            onChange={(e) => setFormData({...formData, rfc: e.target.value})}
                            placeholder="ABC123456XYZ"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium uppercase"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Expense Details */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <FileText size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Detalles del Gasto</span>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Concepto</label>
                        <input 
                          type="text" 
                          value={formData.concept}
                          onChange={(e) => setFormData({...formData, concept: e.target.value})}
                          placeholder="Descripción del gasto"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Categoría</label>
                          <select 
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          >
                            <option>Insumos</option>
                            <option>Servicios</option>
                            <option>Renta</option>
                            <option>Transporte</option>
                            <option>Viáticos</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Fecha</label>
                          <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input 
                              type="date" 
                              value={formData.date}
                              onChange={(e) => setFormData({...formData, date: e.target.value})}
                              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Amount Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <DollarSign size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Monto Total</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                        <input 
                          type="number" 
                          step="0.01"
                          value={formData.total}
                          onChange={(e) => setFormData({...formData, total: e.target.value})}
                          placeholder="0.00"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-brand-navy transition-all text-sm font-medium"
                          required
                        />
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      type="submit"
                      disabled={isSaving}
                      className={`w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                        isSaving 
                          ? 'bg-slate-400 cursor-not-allowed' 
                          : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20'
                      }`}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          Registrando Gasto...
                        </>
                      ) : (
                        <>
                          <Plus size={20} />
                          Registrar Gasto
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : step === 'ocr_result' ? (
                <div className="space-y-8">
                  <div className="bg-brand-navy text-white p-6 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10"><Brain size={60} /></div>
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      <Sparkles size={18} className="text-brand-gold" />
                      Análisis Fiscal IA
                    </h4>
                    <p className="text-xs text-white/70">Hemos procesado tu ticket con éxito. Aquí está el diagnóstico:</p>
                  </div>

                  <div className={`p-6 rounded-3xl border-2 ${ocrAnalysis.isDeductible ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${ocrAnalysis.isDeductible ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                        {ocrAnalysis.isDeductible ? <ShieldCheck size={24} /> : <AlertCircle size={24} />}
                      </div>
                      <div>
                        <h5 className={`font-bold ${ocrAnalysis.isDeductible ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {ocrAnalysis.isDeductible ? 'Gasto Deducible (Libre de Pago)' : 'Gasto No Deducible / Reembolso'}
                        </h5>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          {ocrAnalysis.fiscalAdvice}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Datos Extraídos</h5>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase">Proveedor</p>
                        <p className="text-sm font-bold text-brand-navy">{ocrAnalysis.provider}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase">RFC</p>
                        <p className="text-sm font-bold text-brand-navy">{ocrAnalysis.rfc}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase">Total</p>
                        <p className="text-sm font-bold text-brand-navy">${ocrAnalysis.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase">Fecha</p>
                        <p className="text-sm font-bold text-brand-navy">{ocrAnalysis.date}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setStep('form')}
                      className="py-4 rounded-2xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      Editar Datos
                    </button>
                    <button 
                      onClick={() => handleSave()}
                      className="py-4 rounded-2xl bg-brand-navy text-white font-bold hover:bg-slate-800 shadow-xl shadow-brand-navy/20 transition-all"
                    >
                      Confirmar y Guardar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-brand-navy">¡Gasto Registrado!</h3>
                    <p className="text-slate-500 mt-2">El egreso ha sido contabilizado y clasificado correctamente.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-6">
                    <button 
                      onClick={onClose}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      Cerrar
                    </button>
                    <button 
                      onClick={() => setStep('form')}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all"
                    >
                      Registrar Otro
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
