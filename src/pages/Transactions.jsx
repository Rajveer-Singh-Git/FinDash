import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { format } from 'date-fns';
import { Plus, Search, Download, Edit2, Trash2, ArrowUpDown, FileWarning, X } from 'lucide-react';
import { setFilter, addTransaction, editTransaction, deleteTransaction } from '../store';

export default function Transactions() {
    const dispatch = useDispatch();
    const transactions = useSelector(state => state.transactions.data);
    const filters = useSelector(state => state.filters);
    const currentRole = useSelector(state => state.role.currentRole);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingData, setEditingData] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredData = transactions
        .filter(t =>
            (filters.type === 'All' || t.type === filters.type) &&
            (filters.category === 'All' || t.category === filters.category) &&
            (t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                t.category.toLowerCase().includes(filters.search.toLowerCase()))
        )
        .sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            return filters.sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
        });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleExportCSV = () => {
        const headers = ['Date,Description,Category,Type,Amount'];
        const rows = filteredData.map(t => `${format(new Date(t.date), 'yyyy-MM-dd')},"${t.description}",${t.category},${t.type},${t.amount}`);
        const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "transactions_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            id: editingData ? editingData.id : `txn-${Date.now()}`,
            date: formData.get('date'),
            description: formData.get('description'),
            category: formData.get('category'),
            type: formData.get('type'),
            amount: parseFloat(formData.get('amount')),
        };

        if (editingData) dispatch(editTransaction(payload));
        else dispatch(addTransaction(payload));

        setIsModalOpen(false);
        setEditingData(null);
    };

    const openEditModal = (t) => {
        setEditingData(t);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        Transactions
                        {currentRole === 'viewer' && (
                            <span className="text-xs px-3 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full border border-amber-500/20 backdrop-blur-sm">
                                View Only
                            </span>
                        )}
                    </h1>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button onClick={handleExportCSV} className="flex items-center justify-center gap-2 px-5 py-2.5 glass-card hover:bg-white/60 dark:hover:bg-white/10 rounded-xl transition font-medium text-sm">
                        <Download size={18} /> <span className="hidden md:inline">Export CSV</span>
                    </button>
                    {currentRole === 'admin' && (
                        <button onClick={() => { setEditingData(null); setIsModalOpen(true); }} className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition font-medium text-sm">
                            <Plus size={18} /> New Transaction
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 glass-panel p-5 rounded-[2rem]">
                <div className="relative col-span-1 md:col-span-2">
                    <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={filters.search}
                        onChange={(e) => dispatch(setFilter({ search: e.target.value }))}
                        className="w-full pl-11 pr-4 py-2.5 bg-transparent border border-slate-300 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition placeholder:text-slate-400"
                    />
                </div>
                <select
                    value={filters.type}
                    onChange={(e) => dispatch(setFilter({ type: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-transparent border border-slate-300 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 transition appearance-none dark:bg-[#151518]"
                >
                    <option value="All">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <button
                    onClick={() => dispatch(setFilter({ sortOrder: filters.sortOrder === 'desc' ? 'asc' : 'desc' }))}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 dark:border-white/10 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                    <ArrowUpDown size={18} /> {filters.sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
                </button>
            </div>

            <div className="glass-panel rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 text-sm">
                                <th className="p-5 font-medium whitespace-nowrap">Date</th>
                                <th className="p-5 font-medium">Description</th>
                                <th className="p-5 font-medium">Category</th>
                                <th className="p-5 font-medium text-right whitespace-nowrap">Amount</th>
                                {currentRole === 'admin' && <th className="p-5 font-medium text-right">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.length > 0 ? (
                                paginatedData.map((t) => (
                                    <tr key={t.id} className="border-b border-slate-200 dark:border-white/5 last:border-0 hover:bg-slate-50/50 dark:hover:bg-white/5 transition group">
                                        <td className="p-5 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                            {format(new Date(t.date), 'MMM dd, yyyy')}
                                        </td>
                                        <td className="p-5 font-medium text-slate-800 dark:text-slate-100">
                                            {t.description}
                                        </td>
                                        <td className="p-5">
                                            <span className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5">
                                                {t.category}
                                            </span>
                                        </td>
                                        <td className={`p-5 font-bold text-right whitespace-nowrap ${t.type === 'income' ? 'text-emerald-500' : 'text-slate-800 dark:text-slate-100'}`}>
                                            {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                                        </td>
                                        {currentRole === 'admin' && (
                                            <td className="p-5 flex justify-end gap-2">
                                                <button onClick={() => openEditModal(t)} className="p-2 text-slate-400 hover:text-blue-500 bg-white/50 dark:bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow-sm border border-slate-200 dark:border-white/5">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => dispatch(deleteTransaction(t.id))} className="p-2 text-slate-400 hover:text-rose-500 bg-white/50 dark:bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow-sm border border-slate-200 dark:border-white/5">
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-16 text-center text-slate-500 dark:text-slate-400">
                                        <FileWarning size={48} className="mx-auto mb-4 opacity-50" />
                                        <p className="text-lg font-medium">No transactions found</p>
                                        <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="p-5 border-t border-slate-200 dark:border-white/10 flex justify-between items-center bg-black/5 dark:bg-white/5">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                            className="px-4 py-2 text-sm bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 rounded-xl border border-slate-200 dark:border-white/10 disabled:opacity-50 transition"
                        >
                            Previous
                        </button>
                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(p => p + 1)}
                            className="px-4 py-2 text-sm bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 rounded-xl border border-slate-200 dark:border-white/10 disabled:opacity-50 transition"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>

            {isModalOpen && currentRole === 'admin' && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-md animate-in fade-in">
                    <div className="bg-white dark:bg-[#151518] border border-slate-200 dark:border-white/10 rounded-[2rem] w-full max-w-md p-6 shadow-2xl animate-in zoom-in-95">

                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">{editingData ? 'Edit Transaction' : 'New Transaction'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition">
                                <X size={18} className="text-slate-500" />
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">Type</label>
                                <select name="type" defaultValue={editingData?.type || 'expense'} className="w-full p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition appearance-none">
                                    <option value="expense">Expense</option>
                                    <option value="income">Income</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">Amount (₹)</label>
                                    <input required name="amount" type="number" step="0.01" defaultValue={editingData?.amount} className="w-full p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">Date</label>
                                    <input required name="date" type="date" defaultValue={editingData?.date ? format(new Date(editingData.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd')} className="w-full p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">Description</label>
                                <input required name="description" type="text" placeholder="e.g. Grocery shopping" defaultValue={editingData?.description} className="w-full p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">Category</label>
                                <input required name="category" type="text" placeholder="e.g. Food, Bills, Salary" defaultValue={editingData?.category} className="w-full p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition" />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 rounded-xl transition font-medium">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition font-medium">
                                    Save Transaction
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}