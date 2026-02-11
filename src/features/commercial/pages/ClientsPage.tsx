import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabase';

export const ClientsPage = () => {
    const [clients, setClients] = useState<any[]>([]);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        const { data, error } = await supabase
            .from('clientes_colmados')
            .select('*')
            .order('nombre', { ascending: true });

        if (error) console.error("Error fetching clients:", error);
        else setClients(data || []);
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Cartera de Clientes</h1>
                <button className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold hover:bg-black transition-colors">
                    + Nuevo Cliente
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {clients.map((client) => (
                    <div key={client.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
                                {client.nombre.charAt(0)}
                            </div>
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${client.saldo_pendiente > 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                {client.saldo_pendiente > 0 ? 'Deuda' : 'Al día'}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">{client.nombre}</h3>
                        <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                            <span className="material-icons-round text-sm">phone</span> {client.contacto_whatsapp || 'Sin contacto'}
                        </p>
                        <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-400 uppercase">Saldo Pendiente</span>
                            <span className="font-mono font-bold text-slate-800">RD$ {client.saldo_pendiente?.toLocaleString() || '0.00'}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ClientsPage;
