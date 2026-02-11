import { Egg, Leaf, Timer, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../../../services/supabase';
import { StatCard, StatGrid } from '../../../components/ui/StatCard';
import RecordHarvest from '../../../components/harvest/RecordHarvest';

const Dashboard = () => {
    const [isHarvestOpen, setIsHarvestOpen] = useState(false);
    const [stats, setStats] = useState([
        {
            title: "Huevos para Venta",
            value: "0",
            unit: "unidades",
            detail: "Cargando...",
            icon: <Egg className="text-amber-600" size={20} />,
            bgColor: "bg-amber-100",
        },
        {
            title: "Próxima Eclosión",
            value: "0",
            unit: "días",
            detail: "Cargando...",
            icon: <Timer className="text-blue-600" size={20} />,
            bgColor: "bg-blue-100",
        },
        {
            title: "Cosecha Plátanos",
            value: "0",
            unit: "racimos",
            detail: "Cargando...",
            icon: <Leaf className="text-green-600" size={20} />,
            bgColor: "bg-green-100",
        },
        {
            title: "Ventas Semanales",
            value: "RD$ 0",
            unit: "",
            detail: "Calculando...",
            icon: <TrendingUp className="text-purple-600" size={20} />,
            bgColor: "bg-purple-100",
        },
    ]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // 1. Huevos (inventory)
                const { data: eggsData } = await supabase
                    .from('productos')
                    .select('stock_actual')
                    .eq('nombre', 'Huevos')
                    .single();

                const eggsStock = eggsData?.stock_actual || 0;

                // 2. Next Hatching
                const { data: incubationData } = await supabase
                    .from('lotes_incubacion')
                    .select('fecha_inicio')
                    .eq('estado', 'En progreso')
                    .order('fecha_inicio', { ascending: true })
                    .limit(1);

                let daysToHatch = 0;
                let hatchDetail = "No hay lotes";
                if (incubationData && incubationData.length > 0) {
                    const startDate = new Date(incubationData[0].fecha_inicio);
                    const hatchDate = new Date(startDate);
                    hatchDate.setDate(startDate.getDate() + 21);

                    const today = new Date();
                    const diffTime = Math.abs(hatchDate.getTime() - today.getTime());
                    daysToHatch = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    hatchDetail = `Fecha est: ${hatchDate.toLocaleDateString()}`;
                }

                // 3. Weekly Sales
                const startOfWeek = new Date();
                startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());

                const { data: salesData } = await supabase
                    .from('ventas')
                    .select('monto_total')
                    .gte('fecha_venta', startOfWeek.toISOString());

                const totalSales = salesData?.reduce((acc: number, curr: any) => acc + Number(curr.monto_total), 0) || 0;

                // Update state
                setStats(prev => [
                    {
                        ...prev[0],
                        value: eggsStock.toString(),
                        detail: `${(eggsStock / 30).toFixed(1)} cartones`
                    },
                    {
                        ...prev[1],
                        value: daysToHatch.toString(),
                        detail: hatchDetail
                    },
                    {
                        ...prev[2],
                        value: "12", // Mock for now as schema doesn't support 'future harvest' well yet
                        detail: "Listos para corte"
                    },
                    {
                        ...prev[3],
                        value: `RD$ ${totalSales.toLocaleString()}`,
                        detail: `${salesData?.length || 0} ventas esta semana`
                    }
                ]);

            } catch (error) {
                console.error("Error fetching dashboard stats:", error);
            }
        };

        fetchStats();
    }, []);

    return (
        <>
            <div className="p-6">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Resumen del Terreno</h1>
                    <p className="text-slate-500 text-sm">Estado actual de tu producción y ventas.</p>
                </header>

                {/* Grid de Cards */}
                <StatGrid>
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </StatGrid>


                {/* Sección de Acción Rápida */}
                <div className="mt-10 bg-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold">¿Nueva recolección?</h3>
                        <p className="text-slate-400 text-sm">Registra los huevos o frutos de hoy para actualizar el stock.</p>
                    </div>
                    <button onClick={() => setIsHarvestOpen(true)} className="mt-4 md:mt-0 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-xl font-bold transition-colors">
                        + Registrar Cosecha
                    </button>
                </div>
            </div>
            <RecordHarvest isOpen={isHarvestOpen} onClose={() => setIsHarvestOpen(false)} />
        </>
    );
};

export default Dashboard;