import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { format, subMonths } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { TrendingUp, Award, CalendarDays, Activity } from 'lucide-react';

export default function Insights() {
    const transactions = useSelector(state => state.transactions.data);
    const theme = useSelector(state => state.theme.mode);

    const { topCategories, monthlyData, avgDaily, totalSavings } = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const income = transactions.filter(t => t.type === 'income');

        const catMap = expenses.reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            return acc;
        }, {});

        const sortedCats = Object.entries(catMap)
            .sort(([, a], [, b]) => b - a)
            .map(([name, amount]) => ({ name, amount }));

        const mData = [];
        for (let i = 5; i >= 0; i--) {
            const monthDate = subMonths(new Date(), i);
            const monthName = format(monthDate, 'MMM');

            const monthTxns = transactions.filter(t => format(new Date(t.date), 'MMM') === monthName);
            const mIncome = monthTxns.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
            const mExpense = monthTxns.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);

            mData.push({ name: monthName, income: mIncome, expense: mExpense });
        }

        const totalExp = expenses.reduce((a, b) => a + b.amount, 0);
        const avgDaily = (totalExp / 30).toFixed(2);

        const totalSavings = mData.map(m => ({ name: m.name, savings: m.income - m.expense }));

        return {
            topCategories: sortedCats.slice(0, 3),
            monthlyData: mData,
            avgDaily,
            totalSavings
        };
    }, [transactions]);

    const chartTheme = theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    const tooltipStyle = {
        backgroundColor: theme === 'dark' ? '#151518' : 'rgba(255, 255, 255, 0.9)',
        borderRadius: '16px',
        border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(12px)',
        color: theme === 'dark' ? '#fff' : '#000'
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold mb-8">Financial Insights</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="relative overflow-hidden p-6 rounded-[2rem] bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-xl shadow-rose-500/20 group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-medium text-rose-100">Highest Spending</h3>
                            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Award className="text-white" size={20} />
                            </div>
                        </div>
                        <p className="text-3xl font-bold mb-1 truncate">{topCategories[0]?.name || 'N/A'}</p>
                        <p className="text-rose-100 font-medium">₹{topCategories[0]?.amount.toLocaleString('en-IN')} total</p>
                    </div>
                </div>

                <div className="relative overflow-hidden p-6 rounded-[2rem] bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/20 group">
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-medium text-blue-100">Avg. Daily Spend</h3>
                            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                <CalendarDays className="text-white" size={20} />
                            </div>
                        </div>
                        <p className="text-3xl font-bold mb-1">₹{Number(avgDaily).toLocaleString('en-IN')}</p>
                        <p className="text-blue-100 font-medium">Based on last 30 days</p>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-[2rem] flex flex-col justify-between group hover:bg-white/80 dark:hover:bg-white/5 transition duration-500">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-slate-500 dark:text-slate-400">Savings Trend</h3>
                        <div className="p-2 bg-emerald-500/10 rounded-xl">
                            <TrendingUp className="text-emerald-500" size={20} />
                        </div>
                    </div>
                    <div className="h-20 w-full mt-2 -ml-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={totalSavings}>
                                <Tooltip contentStyle={tooltipStyle} cursor={false} formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Savings']} />
                                <Line
                                    type="monotone"
                                    dataKey="savings"
                                    stroke="#10b981"
                                    strokeWidth={4}
                                    dot={false}
                                    activeDot={{ r: 6, fill: '#10b981', stroke: theme === 'dark' ? '#151518' : '#fff', strokeWidth: 3 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-[2rem]">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2.5 bg-blue-500/10 rounded-xl">
                            <Activity size={20} className="text-blue-500" />
                        </div>
                        <h3 className="text-xl font-bold">Monthly Comparison</h3>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData} barGap={8} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme} />
                                <XAxis dataKey="name" stroke={theme === 'dark' ? '#64748b' : '#94a3b8'} axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke={theme === 'dark' ? '#64748b' : '#94a3b8'} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                <Tooltip
                                    cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}
                                    contentStyle={tooltipStyle}
                                    formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                                />
                                <Bar dataKey="income" name="Income" fill="#3b82f6" radius={[6, 6, 6, 6]} maxBarSize={32} />
                                <Bar dataKey="expense" name="Expenses" fill="#f43f5e" radius={[6, 6, 6, 6]} maxBarSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6 md:p-8 rounded-[2rem] flex flex-col">
                    <h3 className="text-xl font-bold mb-8">Top Expenses</h3>
                    <div className="space-y-8 flex-1 justify-center flex flex-col">
                        {topCategories.map((cat, index) => {
                            const maxAmt = topCategories[0]?.amount || 1;
                            const percent = (cat.amount / maxAmt) * 100;

                            const barColor = index === 0 ? 'bg-rose-500' : index === 1 ? 'bg-amber-500' : 'bg-blue-500';
                            const badgeColor = index === 0 ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
                                index === 1 ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                    'bg-blue-500/10 text-blue-500 border-blue-500/20';

                            return (
                                <div key={cat.name} className="space-y-3 group">
                                    <div className="flex justify-between text-sm font-medium items-center">
                                        <span className="flex items-center gap-3">
                                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${badgeColor}`}>
                                                #{index + 1}
                                            </span>
                                            <span className="text-base text-slate-700 dark:text-slate-200">{cat.name}</span>
                                        </span>
                                        <span className="font-bold text-slate-900 dark:text-white text-base">
                                            ₹{cat.amount.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    <div className="w-full bg-slate-100 dark:bg-white/5 rounded-full h-3 overflow-hidden border border-slate-200 dark:border-white/5">
                                        <div
                                            className={`h-full rounded-full ${barColor} relative overflow-hidden`}
                                            style={{ width: `${percent}%` }}
                                        >

                                            <div className="absolute top-0 left-0 w-full h-full bg-white/20 -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
}