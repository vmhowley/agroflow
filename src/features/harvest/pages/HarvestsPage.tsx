import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabase';

export const HarvestsPage = () => {
    const [harvests, setHarvests] = useState<any[]>([]);

    useEffect(() => {
        fetchHarvests();
    }, []);

    const fetchHarvests = async () => {
        const { data, error } = await supabase
            .from('cosechas')
            .select('*, productos(nombre, unidad)')
            .order('fecha', { ascending: false });

        if (error) console.error("Error fetching harvests:", error);
        else setHarvests(data || []);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Registro de Cosechas</h1>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4">Fecha</th>
                            <th className="p-4">Producto</th>
                            <th className="p-4 text-right">Cantidad</th>
                            <th className="p-4">Destino</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {harvests.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 text-slate-600 font-medium">
                                    {new Date(item.fecha).toLocaleDateString()}
                                </td>
                                <td className="p-4 font-bold text-slate-800">
                                    {item.productos?.nombre || 'Desconocido'}
                                </td>
                                <td className="p-4 text-right font-mono text-slate-600">
                                    {item.cantidad} <span className="text-xs text-slate-400">{item.productos?.unidad}</span>
                                </td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                                        {item.destino}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {harvests.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-slate-400 italic">No hay registros de cosecha</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default HarvestsPage;
