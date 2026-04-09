import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  FileText, 
  ShieldCheck, 
  CheckCircle2,
  Loader2,
  Camera,
  Brain,
  Sparkles,
  AlertCircle,
  FileSearch
} from "lucide-react";
import { GoogleGenAI, Type } from "@google/genai";

interface InvoiceReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InvoiceReaderModal({ isOpen, onClose }: InvoiceReaderModalProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [step, setStep] = useState<'upload' | 'result'>('upload');
  const [analysis, setAnalysis] = useState<any>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        await analyzeInvoice(base64Data);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error reading file:", error);
      setIsScanning(false);
    }
  };

  const analyzeInvoice = async (base64Image: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: 'user',
            parts: [
              { text: "Analiza esta factura (CFDI 4.0). Extrae: Folio Fiscal (UUID), RFC Emisor, RFC Receptor, Uso de CFDI, Régimen Fiscal, Conceptos, Subtotal, IVA, y Total. Valida si la estructura cumple con los requisitos del SAT para ser deducible. Devuelve la respuesta en JSON." },
              { inlineData: { data: base64Image, mimeType: "image/jpeg" } }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              uuid: { type: Type.STRING },
              emisor: { type: Type.STRING },
              receptor: { type: Type.STRING },
              usoCFDI: { type: Type.STRING },
              total: { type: Type.NUMBER },
              isValid: { type: Type.BOOLEAN },
              fiscalDiagnosis: { type: Type.STRING }
            },
            required: ["uuid", "emisor", "receptor", "total", "isValid", "fiscalDiagnosis"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      setAnalysis(result);
      setStep('result');
    } catch (error) {
      console.error("Invoice Analysis Error:", error);
    } finally {
      setIsScanning(false);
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
            className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col"
          >
            <div className="bg-brand-navy p-6 text-white relative">
              <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-brand-gold p-2 rounded-xl">
                  <FileSearch size={20} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Lector de Facturas IA</h3>
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">Transcripción CFDI 4.0</p>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              {step === 'upload' ? (
                <div className="space-y-6 text-center">
                  <div className="bg-brand-navy/5 border-2 border-dashed border-brand-navy/20 rounded-3xl p-12">
                    <input type="file" accept="image/*,application/pdf" id="invoice-upload" className="hidden" onChange={handleFileChange} />
                    {isScanning ? (
                      <div className="flex flex-col items-center">
                        <Loader2 className="animate-spin text-brand-navy mb-4" size={48} />
                        <p className="font-bold text-brand-navy text-lg">Procesando Factura...</p>
                        <p className="text-sm text-slate-400 mt-2">Extrayendo UUID y datos fiscales mediante IA</p>
                      </div>
                    ) : (
                      <label htmlFor="invoice-upload" className="cursor-pointer flex flex-col items-center group">
                        <div className="h-20 w-20 bg-brand-navy text-brand-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                          <Camera size={40} />
                        </div>
                        <h4 className="text-xl font-bold text-brand-navy mb-2">Escanear o Subir Factura</h4>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto">Sube el PDF o imagen de tu factura para transcribir automáticamente todos los datos relevantes.</p>
                      </label>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className={`p-6 rounded-3xl border-2 ${analysis.isValid ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${analysis.isValid ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                        {analysis.isValid ? <ShieldCheck size={24} /> : <AlertCircle size={24} />}
                      </div>
                      <div>
                        <h5 className={`font-bold ${analysis.isValid ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {analysis.isValid ? 'Estructura SAT Válida' : 'Inconsistencia Detectada'}
                        </h5>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{analysis.fiscalDiagnosis}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Metadatos de la Factura</h5>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase">Folio Fiscal (UUID)</p>
                        <p className="text-xs font-mono font-bold text-brand-navy break-all">{analysis.uuid}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase">RFC Emisor</p>
                          <p className="text-sm font-bold text-brand-navy">{analysis.emisor}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase">RFC Receptor</p>
                          <p className="text-sm font-bold text-brand-navy">{analysis.receptor}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase">Total CFDI</p>
                          <p className="text-sm font-bold text-brand-navy">${analysis.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase">Uso CFDI</p>
                          <p className="text-sm font-bold text-brand-navy">{analysis.usoCFDI}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button onClick={() => setStep('upload')} className="w-full py-4 rounded-2xl bg-brand-navy text-white font-bold hover:bg-slate-800 transition-all shadow-xl shadow-brand-navy/20">
                    Escanear Otra Factura
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
