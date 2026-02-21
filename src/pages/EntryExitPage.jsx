import React, { useState } from 'react';
import api from '../services/api';
import { LogIn, LogOut, Search, CreditCard, Car } from 'lucide-react';

const EntryExitPage = () => {
    const [plate, setPlate] = useState('');
    const [status, setStatus] = useState(null); // { type: 'success'|'error', msg: '' }

    const handleEntry = async () => {
        try {
            const res = await api.post('stationings/enter/', { license_plate: plate });
            setStatus({ type: 'success', msg: `Entrée enregistrée. Place: ${res.data.spot_number || 'A1'}` });
            setPlate('');
        } catch (err) {
            setStatus({ type: 'error', msg: err.response?.data?.error || "Erreur lors de l'entrée" });
        }
    };

    const handleExit = async () => {
        try {
            const res = await api.post('stationings/exit/', { license_plate: plate });
            setStatus({ type: 'success', msg: `Sortie enregistrée. Total à payer: ${res.data.total_price} €` });
            setPlate('');
        } catch (err) {
            setStatus({ type: 'error', msg: err.response?.data?.error || "Erreur lors de la sortie" });
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600">
                    Contrôle d'Accès
                </h1>
                <p className="text-slate-500 mt-2">Gérez les entrées et sorties des véhicules manuellement</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Plaque d'immatriculation</label>
                        <div className="relative">
                            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
                            <input
                                type="text"
                                value={plate}
                                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                                className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-xl font-mono uppercase tracking-widest"
                                placeholder="AA-123-BB"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={handleEntry}
                            className="flex flex-col items-center justify-center p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition-all group"
                        >
                            <LogIn size={32} className="mb-2 text-slate-400 group-hover:text-green-500 transition-colors" />
                            <span className="font-bold">Entrée</span>
                        </button>
                        <button
                            onClick={handleExit}
                            className="flex flex-col items-center justify-center p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700 transition-all group"
                        >
                            <LogOut size={32} className="mb-2 text-slate-400 group-hover:text-orange-500 transition-colors" />
                            <span className="font-bold">Sortie</span>
                        </button>
                    </div>
                </div>

                {status && (
                    <div className={cn(
                        "mt-8 p-4 rounded-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-top-4",
                        status.type === 'success' ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                    )}>
                        <div className={cn("p-2 rounded-full", status.type === 'success' ? "bg-green-200" : "bg-red-200")}>
                            {status.type === 'success' ? <CreditCard size={18} /> : <span>!</span>}
                        </div>
                        <p className="font-medium">{status.msg}</p>
                    </div>
                )}
            </div>

            <div className="bg-primary-900 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">Service Premium</h3>
                    <p className="text-primary-200 text-sm">Le calcul des tarifs est automatique basé sur la durée de stationnement.</p>
                </div>
                <Car className="absolute -right-8 -bottom-8 text-white/10" size={160} />
            </div>
        </div>
    );
};

// Helper for classes (simplified since it's a standalone file for tool call)
const cn = (...classes) => classes.filter(Boolean).join(' ');

export default EntryExitPage;
