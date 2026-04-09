import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  PieChart, 
  Tag, 
  Package, 
  MoreVertical, 
  Edit2, 
  Trash2,
  BarChart2,
  Layers
} from "lucide-react";
import { NewProductForm } from "./NewProductForm";

export function ProductsModule() {
  const [isNewProductOpen, setIsNewProductOpen] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, code: '72101500', name: 'Servicios de Consultoría', unit: 'E48 - Unidad de servicio', price: 1500.00, tax: '16% IVA', status: 'Activo' },
    { id: 2, code: '81111500', name: 'Soporte Técnico Remoto', unit: 'E48 - Unidad de servicio', price: 850.00, tax: '16% IVA', status: 'Activo' },
    { id: 3, code: '43231500', name: 'Licencia Software Anual', unit: 'H87 - Pieza', price: 4500.00, tax: '16% IVA', status: 'Activo' },
    { id: 4, code: '80101500', name: 'Capacitación Empresarial', unit: 'E48 - Unidad de servicio', price: 2500.00, tax: 'Exento', status: 'Inactivo' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Productos y Servicios</h2>
          <p className="text-slate-500 mt-1">Configura tu catálogo con claves SAT para agilizar tu facturación.</p>
        </div>
        
        <button 
          onClick={() => setIsNewProductOpen(true)}
          className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20"
        >
          <Plus size={20} />
          Productos o Servicios
        </button>
      </div>

      <NewProductForm 
        isOpen={isNewProductOpen} 
        onClose={() => setIsNewProductOpen(false)}
        onSuccess={(newProduct) => {
          setProducts([newProduct, ...products]);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-navy/5 text-brand-navy flex items-center justify-center">
            <Package size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Catálogo</p>
            <p className="text-xl font-bold text-brand-navy">45 Items</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Layers size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Más vendidos</p>
            <p className="text-xl font-bold text-brand-navy">Consultoría</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BarChart2 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Precio Promedio</p>
            <p className="text-xl font-bold text-brand-navy">$2,337.50</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o clave SAT..." 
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
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Clave / Nombre</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Unidad / Impuesto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estatus</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Precio Unitario</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{product.name}</p>
                    <p className="text-[10px] text-slate-400">SAT: {product.code}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-brand-navy font-medium">{product.unit}</p>
                    <p className="text-[10px] text-slate-400">{product.tax}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      product.status === 'Activo' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">${product.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Editar" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-brand-navy transition-colors shadow-sm border border-transparent hover:border-slate-100">
                        <Edit2 size={16} />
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
