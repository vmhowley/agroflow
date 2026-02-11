import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Egg, Leaf, ShoppingCart, Settings, Users, DollarSign } from 'lucide-react';

export default function Sidebar() {
    const location = useLocation();
    const menuGroups = [
        {
            title: "Producción",
            items: [
                { name: 'Dashboard', path: '/', icon: <Home size={18} /> },
                { name: 'Incubadora', path: '/incubacion', icon: <Egg size={18} /> },
                { name: 'Cosechas', path: '/cosechas', icon: <Leaf size={18} /> },
            ]
        },
        {
            title: "Comercial",
            items: [
                { name: 'Clientes (Colmados)', path: '/clientes', icon: <Users size={18} /> },
                { name: 'Pedidos y Ventas', path: '/ventas', icon: <ShoppingCart size={18} /> },
                { name: 'Finanzas', path: '/finanzas', icon: <DollarSign size={18} /> },
            ]
        },
        {
            title: "Configuración",
            items: [
                { name: 'Ajustes', path: '/settings', icon: <Settings size={18} /> },
            ]
        }
    ];
    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-2xl">
                <div className="p-6 text-xl font-bold text-white flex items-center gap-2 border-b border-slate-800">
                    <div className="bg-green-500 p-1.5 rounded-lg">
                        <Leaf size={20} className="text-white" />
                    </div>
                    AgroFlow <span className="text-xs font-light text-slate-500 uppercase">PRO</span>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-8">
                    {menuGroups.map((group, idx) => (
                        <div key={idx} className="space-y-2">
                            {/* Título del Grupo */}
                            <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                {group.title}
                            </h3>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${isActive
                                                ? 'bg-green-600/10 text-green-400 border-l-4 border-green-500'
                                                : 'hover:bg-slate-800 hover:text-white border-l-4 border-transparent'
                                                }`}
                                        >
                                            <span className={isActive ? 'text-green-400' : 'text-slate-500'}>
                                                {item.icon}
                                            </span>
                                            <span className="text-sm font-medium">{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>
        </div>
    );
};