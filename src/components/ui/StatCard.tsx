import type { ReactNode } from 'react';

interface StatCardProps {
    title: string;
    value: string;
    unit: string;
    detail: string;
    icon: ReactNode;
    bgColor: string;
    trend?: string;
    trendColor?: string;
}

export const StatCard = ({ title, value, unit, detail, icon, bgColor, trend, trendColor }: StatCardProps) => {
    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
                <div className={`${bgColor} p-3 rounded-xl dark:bg-opacity-10`}>
                    {icon}
                </div>
                {trend && (
                    <span className={`text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider ${trendColor}`}>
                        {trend}
                    </span>
                )}
            </div>

            <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">{value}</h2>
                    <span className="text-xs font-bold text-slate-400 uppercase">{unit}</span>
                </div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {title}
                </p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                <p className="text-[10px] font-bold text-slate-400 italic uppercase tracking-widest">
                    {detail}
                </p>
            </div>
        </div>
    );
};

export const StatGrid = ({ children }: { children: ReactNode }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {children}
        </div>
    );
};