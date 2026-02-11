import React, { useState } from 'react';
import { Egg, Leaf, Save, X } from 'lucide-react';

const RecordHarvest = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const [tab, setTab] = useState<'avicola' | 'agricola'>('avicola');
    const [eggs, setEggs] = useState('');
    const [destination, setDestination] = useState('');
    const [product, setProduct] = useState('');
    const [quantity, setQuantity] = useState('');
    const [isReady, setIsReady] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí luego llamarás a la API
        console.log('Guardando:', { eggs, destination, product, quantity, isReady });
        onClose(); // Cierra el modal al guardar
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
                {/* Header con Tabs */}
                <div className="flex border-b">
                    <button
                        onClick={() => setTab('avicola')}
                        className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition-colors ${tab === 'avicola' ? 'bg-amber-50 text-amber-600 border-b-2 border-amber-600' : 'text-slate-400'}`}
                    >
                        <Egg size={20} /> Avícola
                    </button>
                    <button
                        onClick={() => setTab('agricola')}
                        className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition-colors ${tab === 'agricola' ? 'bg-green-50 text-green-600 border-b-2 border-green-600' : 'text-slate-400'}`}
                    >
                        <Leaf size={20} /> Agrícola
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {tab === 'avicola' ? (
                        /* --- SECCIÓN AVÍCOLA --- */
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Huevos Recolectados</label>
                                <input type="number" placeholder="Ej. 30" className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" value={eggs} onChange={(e) => setEggs(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Destino</label>
                                <select className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" value={destination} onChange={(e) => setDestination(e.target.value)}>
                                    <option>Venta (Colmados)</option>
                                    <option>Incubadora (Fértiles)</option>
                                    <option>Consumo Familiar</option>
                                </select>
                            </div>
                        </div>
                    ) : (
                        /* --- SECCIÓN AGRÍCOLA --- */
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Producto</label>
                                <select className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" value={product} onChange={(e) => setProduct(e.target.value)}>
                                    <option value="">Seleccionar</option>
                                    <option value="Plátano Verde">Plátano Verde</option>
                                    <option value="Guineito">Guineito</option>
                                    <option value="Gandules (lbs)">Gandules (lbs)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Cantidad (Racimos / Unidades)</label>
                                <input type="number" placeholder="Ej. 5" className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                            </div>
                            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl">
                                <input type="checkbox" id="listo" className="w-5 h-5 accent-green-600" checked={isReady} onChange={(e) => setIsReady(e.target.checked)} />
                                <label htmlFor="listo" className="text-sm text-green-800 font-medium">¿Listo para entrega inmediata?</label>
                            </div>
                        </div>
                    )}

                    {/* Botones de Acción */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                        >
                            <X size={18} /> Cancelar
                        </button>
                        <button
                            type="submit"
                            className={`flex-1 py-3 rounded-xl font-bold text-white transition-transform active:scale-95 flex items-center justify-center gap-2 ${tab === 'avicola' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-green-600 hover:bg-green-700'}`}
                        >
                            <Save size={18} /> Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecordHarvest;