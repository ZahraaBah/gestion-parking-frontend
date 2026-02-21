import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';

const ReservationPage = () => {
    const [parkings, setParkings] = useState([]);
    const [selectedParking, setSelectedParking] = useState('');
    const [zones, setZones] = useState([]);
    const [selectedZone, setSelectedZone] = useState('');
    const [spots, setSpots] = useState([]);
    const [selectedSpot, setSelectedSpot] = useState('');
    const [reservation, setReservation] = useState({
        start_time: '',
        end_time: ''
    });
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        api.get('parkings/').then(res => setParkings(res.data));
    }, []);

    useEffect(() => {
        if (selectedParking) {
            api.get(`zones/?parking=${selectedParking}`).then(res => setZones(res.data.filter(z => z.parking == selectedParking)));
        }
    }, [selectedParking]);

    useEffect(() => {
        if (selectedZone) {
            api.get(`spots/?zone=${selectedZone}`).then(res => setSpots(res.data.filter(s => s.zone == selectedZone && s.status === 'free')));
        }
    }, [selectedZone]);

    const handleReserve = async (e) => {
        e.preventDefault();
        try {
            await api.post('reservations/', {
                spot: selectedSpot,
                start_time: reservation.start_time,
                end_time: reservation.end_time,
                is_active: true
            });
            // Also update spot status to reserved
            await api.patch(`spots/${selectedSpot}/`, { status: 'reserved' });
            setSuccess(true);
        } catch (err) {
            alert("Erreur lors de la réservation");
        }
    };

    if (success) {
        return (
            <div className="max-w-md mx-auto mt-20 text-center animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Réservation Confirmée !</h2>
                <p className="text-slate-500 mt-4">Votre place a été réservée avec succès. Vous pouvez la retrouver dans votre tableau de bord.</p>
                <button onClick={() => window.location.reload()} className="mt-8 btn-primary px-8">Nouvelle réservation</button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Réserver une Place</h1>
                <p className="text-slate-500">Planifiez votre stationnement à l'avance</p>
            </div>

            <form onSubmit={handleReserve} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Choisir un Parking</label>
                        <select
                            value={selectedParking}
                            onChange={(e) => setSelectedParking(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        >
                            <option value="">Sélectionner...</option>
                            {parkings.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Choisir une Zone</label>
                        <select
                            value={selectedZone}
                            onChange={(e) => setSelectedZone(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                            disabled={!selectedParking}
                        >
                            <option value="">Sélectionner...</option>
                            {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Place disponible</label>
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                        {spots.map(s => (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => setSelectedSpot(s.id)}
                                className={`p-3 rounded-xl border-2 font-mono font-bold transition-all ${selectedSpot === s.id ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-slate-100 text-slate-600 hover:border-primary-200'}`}
                            >
                                {s.number}
                            </button>
                        ))}
                        {selectedZone && spots.length === 0 && <p className="col-span-full text-sm text-red-400">Aucune place libre dans cette zone.</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Clock size={16} className="text-primary-600" />
                            Début
                        </label>
                        <input
                            type="datetime-local"
                            value={reservation.start_time}
                            onChange={(e) => setReservation({ ...reservation, start_time: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Clock size={16} className="text-primary-600" />
                            Fin
                        </label>
                        <input
                            type="datetime-local"
                            value={reservation.end_time}
                            onChange={(e) => setReservation({ ...reservation, end_time: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="w-full btn-primary py-4 font-bold mt-8" disabled={!selectedSpot}>
                    Confirmer la réservation
                </button>
            </form>
        </div>
    );
};

export default ReservationPage;
