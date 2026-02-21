import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { CreditCard, Plus, Trash2, Shield, Settings } from 'lucide-react';

const TariffManager = () => {
    const [tariffs, setTariffs] = useState([]);
    const [parkings, setParkings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newTariff, setNewTariff] = useState({
        parking: '',
        name: '',
        tariff_type: 'hourly',
        price: ''
    });

    const fetchData = async () => {
        try {
            const [tariffRes, parkingRes] = await Promise.all([
                api.get('tariffs/'),
                api.get('parkings/')
            ]);
            setTariffs(tariffRes.data);
            setParkings(parkingRes.data);
            if (parkingRes.data.length > 0) {
                setNewTariff(prev => ({ ...prev, parking: parkingRes.data[0].id }));
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAddTariff = async (e) => {
        e.preventDefault();
        try {
            await api.post('tariffs/', newTariff);
            setNewTariff({ ...newTariff, name: '', price: '' });
            fetchData();
        } catch (err) {
            alert("Erreur lors de l'ajout du tarif");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer ce tarif ?")) {
            try {
                await api.delete(`tariffs/${id}/`);
                fetchData();
            } catch (err) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gestion des Tarifs</h1>
                <p className="text-slate-500">Définissez les modèles de tarification pour vos zones</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                    <Settings size={20} className="text-primary-600" />
                    Ajouter un modèle de tarif
                </h3>
                <form onSubmit={handleAddTariff} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Parking</label>
                        <select
                            value={newTariff.parking}
                            onChange={(e) => setNewTariff({ ...newTariff, parking: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        >
                            {parkings.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Nom</label>
                        <input
                            type="text"
                            placeholder="ex: Heure de pointe"
                            value={newTariff.name}
                            onChange={(e) => setNewTariff({ ...newTariff, name: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Type</label>
                        <select
                            value={newTariff.tariff_type}
                            onChange={(e) => setNewTariff({ ...newTariff, tariff_type: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                        >
                            <option value="hourly">Horaire</option>
                            <option value="daily">Journalier</option>
                            <option value="monthly">Abonnement Mensuel</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase">Prix (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={newTariff.price}
                                onChange={(e) => setNewTariff({ ...newTariff, price: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary p-3 rounded-2xl">
                            <Plus size={24} />
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tariffs.map(tariff => (
                    <div key={tariff.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex items-start justify-between">
                            <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl">
                                <CreditCard size={24} />
                            </div>
                            <button
                                onClick={() => handleDelete(tariff.id)}
                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                        <div className="mt-4">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                {parkings.find(p => p.id === tariff.parking)?.name || 'Parking'}
                            </p>
                            <h3 className="text-xl font-bold text-slate-900">{tariff.name}</h3>
                            <div className="mt-4 flex items-baseline gap-1">
                                <span className="text-3xl font-black text-slate-900">{tariff.price} €</span>
                                <span className="text-slate-500 text-sm font-medium">/
                                    {tariff.tariff_type === 'hourly' ? 'heure' : tariff.tariff_type === 'daily' ? 'jour' : 'mois'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TariffManager;
