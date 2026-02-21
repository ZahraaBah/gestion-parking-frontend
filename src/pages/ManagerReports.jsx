import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileText, Download, Users as UsersIcon, Calendar } from 'lucide-react';

const ManagerReports = () => {
    const [stationings, setStationings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('stationings/').then(res => {
            setStationings(res.data.filter(s => s.exit_time).sort((a, b) => new Date(b.exit_time) - new Date(a.exit_time)));
            setLoading(false);
        });
    }, []);

    const totalRevenue = stationings.reduce((acc, curr) => acc + parseFloat(curr.total_price), 0);

    // Group revenue by date for chart
    const revenueByDate = stationings.reduce((acc, curr) => {
        const date = new Date(curr.exit_time).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
        acc[date] = (acc[date] || 0) + parseFloat(curr.total_price);
        return acc;
    }, {});

    const chartData = Object.entries(revenueByDate).map(([name, revenue]) => ({ name, revenue })).slice(-7);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Rapports & Analyses</h1>
                    <p className="text-slate-500">Consultez les performances et l'activité des parkings</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Download size={20} />
                    <span>Exporter CSV</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium mb-1">Total Revenus (Historique)</p>
                    <p className="text-3xl font-black text-slate-900">{totalRevenue.toFixed(2)} €</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium mb-1">Nombre de Sessions</p>
                    <p className="text-3xl font-black text-slate-900">{stationings.length}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium mb-1">Panier Moyen</p>
                    <p className="text-3xl font-black text-slate-900">
                        {stationings.length > 0 ? (totalRevenue / stationings.length).toFixed(2) : 0} €
                    </p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-xl mb-8">Tendances des Revenus</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold text-xl">Détails des Sessions Clients</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Véhicule</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Durée</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Montant</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr><td colSpan="4" className="text-center py-10 text-slate-400">Chargement...</td></tr>
                        ) : stationings.map(s => (
                            <tr key={s.id}>
                                <td className="px-6 py-4">
                                    <span className="font-mono font-bold text-slate-900 uppercase">{s.vehicle_plate}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {Math.round((new Date(s.exit_time) - new Date(s.entry_time)) / 3600000)}h
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {new Date(s.exit_time).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-right font-bold text-slate-900">
                                    {s.total_price} €
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManagerReports;
