import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, ArrowLeft, Layers, MapPin } from 'lucide-react';

const ZoneSpotManager = ({ parkingId, onBack }) => {
    const [zones, setZones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newZoneName, setNewZoneName] = useState('');
    const [selectedZone, setSelectedZone] = useState(null);
    const [spots, setSpots] = useState([]);

    const fetchZones = async () => {
        try {
            const res = await api.get(`zones/?parking=${parkingId}`);
            setZones(res.data.filter(z => z.parking === parkingId));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchSpots = async (zoneId) => {
        try {
            const res = await api.get(`spots/?zone=${zoneId}`);
            setSpots(res.data.filter(s => s.zone === zoneId));
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchZones();
    }, [parkingId]);

    useEffect(() => {
        if (selectedZone) {
            fetchSpots(selectedZone.id);
        }
    }, [selectedZone]);

    const handleAddZone = async (e) => {
        e.preventDefault();
        try {
            await api.post('zones/', { parking: parkingId, name: newZoneName, capacity: 10 });
            setNewZoneName('');
            fetchZones();
        } catch (err) {
            alert("Erreur ajout zone");
        }
    };

    const handleAddSpot = async (number) => {
        try {
            await api.post('spots/', { zone: selectedZone.id, number, status: 'free' });
            fetchSpots(selectedZone.id);
        } catch (err) {
            alert("Erreur ajout place");
        }
    };

    const deleteItem = async (type, id) => {
        if (window.confirm(`Supprimer cet élément ?`)) {
            try {
                await api.delete(`${type}s/${id}/`);
                type === 'zone' ? fetchZones() : fetchSpots(selectedZone.id);
                if (type === 'zone' && selectedZone?.id === id) setSelectedZone(null);
            } catch (err) {
                alert("Erreur suppression");
            }
        }
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <button onClick={onBack} className="flex items-center space-x-2 text-slate-500 hover:text-primary-600 font-bold transition-colors">
                <ArrowLeft size={20} />
                <span>Retour aux parkings</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Zones List */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                        <Layers className="text-primary-600" size={24} />
                        Zones
                    </h3>
                    <form onSubmit={handleAddZone} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            placeholder="Nom de zone (ex: Zone A)"
                            value={newZoneName}
                            onChange={(e) => setNewZoneName(e.target.value)}
                            className="flex-1 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500"
                            required
                        />
                        <button type="submit" className="p-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors">
                            <Plus size={20} />
                        </button>
                    </form>

                    <div className="space-y-2">
                        {zones.map(zone => (
                            <div
                                key={zone.id}
                                onClick={() => setSelectedZone(zone)}
                                className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${selectedZone?.id === zone.id ? 'bg-primary-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
                            >
                                <span className="font-bold">{zone.name}</span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); deleteItem('zone', zone.id); }}
                                    className={`p-1 rounded-lg transition-colors ${selectedZone?.id === zone.id ? 'hover:bg-white/20 text-white' : 'hover:bg-red-50 text-slate-300 hover:text-red-500'}`}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Spots Grid */}
                <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm min-h-[400px]">
                    {selectedZone ? (
                        <>
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black">Places dans {selectedZone.name}</h3>
                                <button
                                    onClick={() => handleAddSpot(`${selectedZone.name.split(' ').pop()}${spots.length + 1}`)}
                                    className="btn-primary py-2 px-4 flex items-center gap-2"
                                >
                                    <Plus size={18} />
                                    <span>Ajouter une place</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                                {spots.map(spot => (
                                    <div key={spot.id} className="relative group">
                                        <div className={`aspect-square flex flex-col items-center justify-center rounded-2xl border-2 transition-all font-mono font-bold ${spot.status === 'occupied' ? 'bg-red-50 border-red-200 text-red-600' : 'bg-green-50 border-green-200 text-green-600'}`}>
                                            <span className="text-lg">{spot.number}</span>
                                            <span className="text-[10px] uppercase tracking-tighter opacity-60">{spot.status}</span>
                                        </div>
                                        <button
                                            onClick={() => deleteItem('spot', spot.id)}
                                            className="absolute -top-2 -right-2 p-1 bg-white border border-slate-100 shadow-sm text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
                            <MapPin size={48} className="mb-4 opacity-10" />
                            <p className="font-medium">Sélectionnez une zone pour gérer les places de stationnement.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const X = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export default ZoneSpotManager;
