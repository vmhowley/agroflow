interface StatCardProps {
    title: string;
    value: string | number;
    label: string;
    icon: string;
    colorClass: string;
    trend?: string;
}

export const StatCard = ({ title, value, label, icon, colorClass, trend }: StatCardProps) => (
    <div className="bg-white dark:bg-card-dark p-5 rounded-xl border border-neutral-light dark:border-neutral-dark shadow-sm">
        <div className="flex items-start justify-between mb-4">
            <div className={`p-2 rounded-lg ${colorClass}`}>
                <span className="material-icons-round">{icon}</span>
            </div>
            {trend && <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">{trend}</span>}
        </div>
        <h3 className="text-2xl font-bold dark:text-white">{value}</h3>
        <p className="text-sm text-slate-500">{label}</p>
    </div>
);