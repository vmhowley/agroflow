import { Egg, Leaf, Timer, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import RecordHarvest from '../../harvest/pages/RecordHarvest';

const Dashboard = () => {
    const [isHarvestOpen, setIsHarvestOpen] = useState(false);
    // Estos datos luego vendrán de tu base de datos (Supabase/Firebase)
    const stats = [
        {
            title: "Huevos para Venta",
            value: "145",
            unit: "unidades",
            detail: "4.8 cartones listos",
            icon: <Egg className="text-amber-600" />,
            bgColor: "bg-amber-100",
        },
        {
            title: "Próxima Eclosión",
            value: "8",
            unit: "días",
            detail: "Tanda: 24 pollitos",
            icon: <Timer className="text-blue-600" />,
            bgColor: "bg-blue-100",
        },
        {
            title: "Cosecha Plátanos",
            value: "12",
            unit: "racimos",
            detail: "Listos para corte lunes",
            icon: <Leaf className="text-green-600" />,
            bgColor: "bg-green-100",
        },
        {
            title: "Ventas Semanales",
            value: "RD$ 4,500",
            unit: "",
            detail: "3 colmados pendientes",
            icon: <TrendingUp className="text-purple-600" />,
            bgColor: "bg-purple-100",
        },
    ];

    return (
        <>
            <div className="p-6">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Resumen del Terreno</h1>
                    <p className="text-slate-500 text-sm">Estado actual de tu producción y ventas.</p>
                </header>

                {/* Grid de Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${stat.bgColor} p-3 rounded-xl`}>
                                    {stat.icon}
                                </div>
                                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    {stat.title}
                                </span>
                            </div>

                            <div className="flex items-baseline gap-2">
                                <h2 className="text-3xl font-bold text-slate-800">{stat.value}</h2>
                                <span className="text-sm text-slate-500 font-medium">{stat.unit}</span>
                            </div>

                            <p className="mt-2 text-sm text-slate-400 border-t pt-2 border-slate-50 mt-4 italic">
                                {stat.detail}
                            </p>
                        </div>
                    ))}
                </div>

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