import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    MapPin,
    Car,
    Settings,
    LogOut,
    Menu,
    ChevronLeft,
    ChevronRight,
    History,
    CreditCard,
    Users,
    CalendarClock,
    BarChart3
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Tableau de bord', path: '/', icon: LayoutDashboard },
        { name: 'Utilisateurs', path: '/users', icon: Users, roles: ['admin', 'manager'] },
        { name: 'Parkings', path: '/parkings', icon: MapPin, roles: ['admin', 'manager'] },
        { name: 'Tarifs', path: '/tariffs', icon: CreditCard, roles: ['admin', 'manager'] },
        { name: 'Entrées/Sorties', path: '/stationing', icon: Car, roles: ['admin', 'manager'] },
        { name: 'Rapports', path: '/reports', icon: BarChart3, roles: ['admin', 'manager'] },
        { name: 'Réserver', path: '/reserve', icon: CalendarClock, roles: ['client', 'admin'] },
        { name: 'Mes Véhicules', path: '/vehicles', icon: Car, roles: ['client', 'admin'] },
        { name: 'Historique', path: '/history', icon: History, roles: ['client', 'admin'] },
        { name: 'Paramètres', path: '/settings', icon: Settings, roles: ['admin'] },
    ];

    const filteredMenu = menuItems.filter(item => !item.roles || item.roles.includes(user?.role));

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col flex-shrink-0 border-r border-slate-800">
                <div className="p-6 flex items-center space-x-3 bg-slate-900 border-b border-slate-800 shrink-0">
                    <div className="p-2 bg-primary-600 rounded-lg shadow-lg shadow-primary-600/20"><Car size={24} /></div>
                    <span className="text-xl font-bold tracking-tight">ParkMaster</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                    <p className="px-3 mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Menu Principal</p>
                    {filteredMenu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center justify-between p-3 rounded-xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-primary-600 text-white shadow-lg shadow-primary-600/20"
                                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                            )}
                        >
                            {({ isActive }) => (
                                <>
                                    <div className="flex items-center space-x-3 relative z-10">
                                        <item.icon size={18} className={cn("transition-colors", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                                        <span className="text-sm font-medium">{item.name}</span>
                                    </div>
                                    <ChevronRight size={14} className={cn("transition-all duration-300", isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0")} />
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800 bg-slate-900 shrink-0">
                    <div className="flex items-center space-x-3 p-3 mb-3 bg-slate-800/40 rounded-2xl border border-white/5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center font-bold text-white shadow-inner">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold truncate text-slate-100">{user?.username || 'Utilisateur'}</p>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{user?.role || 'visiteur'}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 text-sm font-medium group"
                    >
                        <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Déconnexion</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="text-lg font-semibold text-slate-800">Système de gestion</h2>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <span>Système en ligne</span>
                        </div>
                    </div>
                </header>
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
