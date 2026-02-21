import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { CreditCard, Calendar, Clock, MapPin } from 'lucide-react';

const PaymentHistory = () => {
    const [stationings, setStationings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('stationings/');
                // Filter those that have exit_time (completed)
                setStationings(res.data.filter(s => s.exit_time).sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time)));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Historique des Paiements</h1>
                <p className="text-slate-500">Consultez vos reçus et transactions passées</p>
            </div>

            {loading ? (
                <div className="text-center p-12 text-slate-400">Chargement...</div>
            ) : stationings.length === 0 ? (
                <div className="text-center p-20 bg-white rounded-3xl border border-slate-100 shadow-sm text-slate-500">
                    <CreditCard size={48} className="mx-auto mb-4 opacity-20 text-primary-600" />
                    <p className="text-xl font-bold text-slate-900">Aucun historique de paiement</p>
                    <p className="mt-2 text-slate-400">Vos factures apparaîtront ici après vos stationnements.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {stationings.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start space-x-4">
                                    <div className="p-4 bg-green-50 text-green-600 rounded-2xl">
                                        <CreditCard size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-slate-900 uppercase font-mono tracking-tighter">
                                            Véhicule: {item.vehicle_plate}
                                        </p>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar size={14} />
                                                <span>Entrée: {formatDate(item.entry_time)}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                <span>Sortie: {formatDate(item.exit_time)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between md:flex-col md:items-end md:justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8">
                                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Montant Payé</p>
                                    <p className="text-3xl font-black text-slate-900">{item.total_price} €</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PaymentHistory;
