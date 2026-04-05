
import React, { useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, toggleRole } from '../store';
import { Moon, Sun, Shield, Eye, Grid, ArrowRightLeft, Activity } from 'lucide-react';

export default function Layout() {
    const dispatch = useDispatch();
    const { mode } = useSelector(state => state.theme);
    const { currentRole } = useSelector(state => state.role);

    useEffect(() => {
        if (mode === 'dark') document.documentElement.classList.add('dark');
    }, [mode]);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: Grid },
        { name: 'Transactions', path: '/transactions', icon: ArrowRightLeft },
        { name: 'Insights', path: '/insights', icon: Activity },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <nav className="sticky top-0 z-50 px-4 pt-4 pb-2">
                <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between">

                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">FinDash</span>
                    </div>

                    <div className="hidden md:flex items-center gap-2 glass-card rounded-full px-2 py-1">
                        {navItems.map((item) => (
                            <NavLink key={item.name} to={item.path} className={({ isActive }) =>
                                `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? 'bg-white dark:bg-white/10 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`
                            }>
                                <item.icon size={16} /> {item.name}
                            </NavLink>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button onClick={() => dispatch(toggleRole())} title={`Current Role: ${currentRole}`} className="p-2.5 rounded-full glass-card text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/10 transition">
                            {currentRole === 'admin' ? <Shield size={18} className="text-amber-500" /> : <Eye size={18} />}
                        </button>
                        <button onClick={() => dispatch(toggleTheme())} className="p-2.5 rounded-full glass-card text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/10 transition">
                            {mode === 'dark' ? <Moon size={18} className="text-blue-400" /> : <Sun size={18} className="text-amber-500" />}
                        </button>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-emerald-400 p-[2px]">
                            <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${currentRole}`} alt="Profile" className="w-full h-full rounded-full bg-white dark:bg-black object-cover" />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-24 md:pb-8 animate-in fade-in duration-700">
                <Outlet />
            </main>

            <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
                <div className="glass-panel rounded-full flex justify-around p-2">
                    {navItems.map((item) => (
                        <NavLink key={item.name} to={item.path} className={({ isActive }) =>
                            `flex flex-col items-center p-3 rounded-full transition-all ${isActive ? 'bg-blue-50 dark:bg-white/10 text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`
                        }>
                            <item.icon size={20} />
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    );
}