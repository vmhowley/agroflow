
export const BatchCard = ({ batch }: { batch: any }) => {
    const progress = Math.min((batch.currentDay / 21) * 100, 100);

    // Colores vibrantes de Stitch
    const statusStyles = {
        near_hatching: "bg-green-100 text-green-700 border-green-200",
        in_progress: "bg-blue-50 text-blue-600 border-blue-100",
        alert: "bg-red-50 text-red-600 border-red-100"
    };

    return (
        <div className={`
      group relative flex flex-col p-8 rounded-[2rem] border bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1
      dark:bg-slate-900 dark:border-slate-800
      ${batch.alert ? 'border-red-200 ring-4 ring-red-50/50' : 'border-slate-100'}
    `}>

            {/* Header de la Card con más espacio */}
            <div className="flex justify-between items-start mb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase tracking-widest ${statusStyles[batch.status as keyof typeof statusStyles]}`}>
                            {batch.status.replace('_', ' ')}
                        </span>
                        <span className="text-slate-400 text-xs font-bold tracking-tight">{batch.breed}</span>
                    </div>
                    <h4 className="text-2xl font-black text-slate-800 dark:text-white tracking-tighter">
                        {batch.id}
                    </h4>
                </div>
                <button className="text-slate-300 hover:text-slate-500 transition-colors">
                    <span className="material-icons-round">more_vert</span>
                </button>
            </div>

            {/* Info de Fechas (Lo que le falta a tu versión) */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="space-y-1">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Set Date</p>
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                        <span className="material-icons-round text-sm">calendar_today</span> Oct 12
                    </p>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Est. Hatch</p>
                    <p className={`text-sm font-bold flex items-center gap-1 ${batch.alert ? 'text-red-500' : 'text-slate-600'}`}>
                        <span className="material-icons-round text-sm">{batch.alert ? 'warning' : 'event'}</span> Nov 02
                    </p>
                </div>
            </div>

            {/* Progress Section: Números más grandes */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-3">
                    <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">{batch.currentDay}</span>
                        <span className="text-lg text-slate-300 font-bold">/21</span>
                    </div>
                    <span className={`text-sm font-black ${batch.alert ? 'text-red-600' : 'text-green-500'}`}>
                        {Math.round(progress)}%
                    </span>
                </div>

                {/* Barra de progreso gruesa tipo Stitch */}
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1">
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${batch.alert ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="flex justify-between mt-3 px-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Incubator {batch.incubator}</span>
                    <span>{batch.totalEggs} Eggs</span>
                </div>
            </div>

            {/* Botones: Estilo "Glass" y "Solid" */}
            <div className="mt-auto grid grid-cols-2 gap-4">
                <button className="px-4 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl border-2 border-slate-100 text-slate-500 hover:bg-slate-50 transition-all active:scale-95 dark:border-slate-800">
                    Log Check
                </button>
                <button className="px-4 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl bg-[#132235] text-white shadow-xl shadow-slate-200 dark:shadow-none hover:bg-black active:scale-95 transition-all">
                    Detalles
                </button>
            </div>
        </div>
    );
};