import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabase';

export const SalesPage = () => {
    const [sales, setSales] = useState<any[]>([]);

    useEffect(() => {
        fetchSales();
    }, []);

    const fetchSales = async () => {
        const { data, error } = await supabase
            .from('ventas')
            .select('*, clientes_colmados(nombre)')
            .order('fecha_venta', { ascending: false });

        if (error) console.error("Error fetching sales:", error);
        else setSales(data || []);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Pedidos y Ventas</h1>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4">Fecha</th>
                            <th className="p-4">Cliente</th>
                            <th className="p-4 text-right">Total</th>
                            <th className="p-4">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {sales.map((sale) => (
                            <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 text-slate-600 font-medium">
                                    {new Date(sale.fecha_venta).toLocaleDateString()}
                                </td>
                                <td className="p-4 font-bold text-slate-800">
                                    {sale.clientes_colmados?.nombre || 'Cliente General'}
                                </td>
                                <td className="p-4 text-right font-mono text-slate-600">
                                    RD$ {Number(sale.monto_total).toLocaleString()}
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold border ${sale.estado_pago === 'Pagado'
                                            ? 'bg-green-100 text-green-700 border-green-200'
                                            : 'bg-amber-100 text-amber-700 border-amber-200'
                                        }`}>
                                        {sale.estado_pago}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {sales.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-slate-400 italic">No hay ventas registradas</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default SalesPage;
