import React from 'react';
import { useSelector } from 'react-redux';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { ArrowUpRight, ArrowDownRight, CreditCard, Send, Download, RefreshCw } from 'lucide-react';

export default function Dashboard() {
    const transactions = useSelector(state => state.transactions.data);
    const theme = useSelector(state => state.theme.mode);

    const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = income - expenses;
    const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

    const monthlyData = [
        { name: 'Jan', value: 1200 }, { name: 'Feb', value: 1900 }, { name: 'Mar', value: 3000 },
        { name: 'Apr', value: 2200 }, { name: 'May', value: 2800 }, { name: 'Jun', value: 2500 }
    ];

    const pieData = [
        { name: 'Successful', value: 65, color: '#a855f7' },
        { name: 'Soft Decline', value: 15, color: '#3b82f6' },
        { name: 'Hard Decline', value: 10, color: '#10b981' }
    ];

    return (
        <div className="space-y-6">
            <div className="w-full rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-8 text-white relative overflow-hidden shadow-2xl">

                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>

                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                    <div>
                        <p className="text-blue-100 text-sm font-medium mb-2">Total Balance</p>
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                            ₹{balance.toLocaleString('en-IN')}
                            <span className="text-3xl text-blue-300">.00</span>
                        </h1>
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                            <p className="text-blue-100 text-xs mb-1">Total Income</p>
                            <p className="text-xl font-semibold">₹{income.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                            <p className="text-blue-100 text-xs mb-1">Total Expenses</p>
                            <p className="text-xl font-semibold">₹{expenses.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                            <p className="text-blue-100 text-xs mb-1">Savings Rate</p>
                            <p className="text-xl font-semibold">{savingsRate}%</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                            <p className="text-blue-100 text-xs mb-1">Growth</p>
                            <p className="text-xl font-semibold text-emerald-300">+12.4%</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                <div className="md:col-span-4 flex flex-col gap-6">
                    <div className="glass-panel p-6 rounded-[2rem] flex-1">
                        <h3 className="text-lg font-semibold mb-6">Monthly Spending</h3>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyData}>
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: theme === 'dark' ? '#151518' : '#fff', borderRadius: '12px', border: 'none' }} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
                                    <Bar dataKey="value" fill={theme === 'dark' ? '#3b82f6' : '#60a5fa'} radius={[6, 6, 6, 6]} barSize={24} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-[2rem] flex-1">
                        <h3 className="text-lg font-semibold mb-2">Revenue</h3>
                        <p className="text-3xl font-bold mb-4">₹267,384</p>
                        <div className="h-24">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={monthlyData}>
                                    <defs>
                                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip contentStyle={{ display: 'none' }} />
                                    <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-4 glass-panel p-6 rounded-[2rem] flex flex-col">
                    <h3 className="text-lg font-semibold mb-2">Transactions</h3>

                    <div className="h-48 relative -mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="100%" startAngle={180} endAngle={0} innerRadius={80} outerRadius={110} paddingAngle={2} dataKey="value" stroke="none">
                                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#151518' : '#fff', borderRadius: '12px', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                        {pieData.map((d) => (
                            <div key={d.name} className="flex flex-col">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></div>
                                    <span className="text-xs text-slate-500">{d.name}</span>
                                </div>
                                <span className="text-sm font-semibold">{d.value}%</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 space-y-4 flex-1">
                        {transactions.slice(0, 3).map((t) => (
                            <div key={t.id} className="flex justify-between items-center border-b border-slate-200 dark:border-white/5 pb-3 last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-xl ${t.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-500' : 'bg-slate-100 dark:bg-white/5'}`}>
                                        <CreditCard size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{t.description}</p>
                                        <p className="text-xs text-slate-500">{new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                    {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="md:col-span-4 flex flex-col gap-6">
                    <div className="relative h-56 rounded-[2rem] bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="flex justify-between items-center">
                                <CreditCard size={28} className="text-white/80" />
                                <span className="font-bold italic text-xl tracking-wider text-white/90">VISA</span>
                            </div>
                            <div>
                                <p className="text-white/60 text-xs mb-1">Cardholder Name</p>
                                <p className="font-medium tracking-wide">Rajveer</p>
                                <div className="flex gap-4 mt-4 text-white/80 font-mono tracking-widest text-lg">
                                    <span>••••</span>
                                    <span>••••</span>
                                    <span>••••</span>
                                    <span>4242</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-[2rem] flex-1">
                        <h3 className="text-sm font-semibold mb-4 text-slate-500">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                            <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white transition shadow-lg shadow-blue-500/20">
                                <Send size={16} /> Transfer
                            </button>
                            <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition">
                                <Download size={16} /> Request
                            </button>
                        </div>
                        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition">
                            <RefreshCw size={16} /> Swap
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}