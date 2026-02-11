import { useEffect, useState } from 'react';
import { BatchCard } from '../../components/incubation/BatchCard';
import { supabase } from '../../services/supabase';

interface Batch {
    id: string;
    currentDay: number;
    totalEggs: number;
    incubator: string;
    breed: string;
    status: string;
    alert: boolean;
}

export const IncubationPage = () => {
    const [batches, setBatches] = useState<Batch[]>([]);

    useEffect(() => {
        fetchBatches();
    }, []);

    const fetchBatches = async () => {
        const { data, error } = await supabase
            .from('lotes_incubacion')
            .select('*')
            .order('fecha_inicio', { ascending: false });

        if (error) {
            console.error('Error fetching batches:', error);
            return;
        }

        if (data) {
            const mappedBatches = data.map((item: any) => { // Type as any for now to avoid extensive shape definition of DB row
                const startDate = new Date(item.fecha_inicio);
                const today = new Date();
                const diffTime = Math.abs(today.getTime() - startDate.getTime());
                const currentDay = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                // Determine logic for status/alert
                // Assuming 21 days is hatch
                let status = 'in_progress';
                if (currentDay >= 19 && currentDay < 22) status = 'near_hatching';
                if (currentDay >= 22) status = 'alert';

                return {
                    id: item.id.slice(0, 8).toUpperCase(), // Short ID
                    currentDay,
                    totalEggs: item.cantidad_huevos,
                    incubator: item.incubadora_id || 'N/A',
                    breed: item.raza,
                    status,
                    alert: status === 'alert'
                };
            });
            setBatches(mappedBatches);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
            {batches.map((batch) => (
                <BatchCard key={batch.id} batch={batch} />
            ))}

            <button
                className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[2rem] h-full min-h-[300px] flex items-center justify-center text-slate-400 hover:text-green-500 hover:border-green-300 transition-all font-bold tracking-widest uppercase text-sm"
                onClick={() => alert("Modal de Nuevo Lote pendiente")}
            >
                + Nuevo Lote
            </button>
        </div>
    );
};