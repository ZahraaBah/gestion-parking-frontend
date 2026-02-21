import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, Edit2, MapPin, Search, ChevronRight } from 'lucide-react';
import ParkingFormModal from '../components/ParkingFormModal';
import ZoneSpotManager from '../components/ZoneSpotManager';

const ParkingManager = () => {
    const [parkings, setParkings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingParking, setEditingParking] = useState(null);
    const [selectedParkingId, setSelectedParkingId] = useState(null);

    const fetchParkings = async () => {
        try {
            const res = await api.get('parkings/');
            setParkings(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchParkings();
    }, []);

    const handleOpenCreate = () => {
        setEditingParking(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (e, parking) => {
        e.stopPropagation();
        setEditingParking(parking);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (data) => {
        try {
            if (editingParking) {
                await api.put(`parkings/${editingParking.id}/`, data);
            } else {
                await api.post('parkings/', data);
            }
            setIsModalOpen(false);
            fetchParkings();
        } catch (err) {
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (window.confirm("Voulez-vous vraiment supprimer ce parking ?")) {
            try {
                await api.delete(`parkings/${id}/`);
                fetchParkings();
            } catch (err) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    if (selectedParkingId) {
        return <ZoneSpotManager parkingId={selectedParkingId} onBack={() => setSelectedParkingId(null)} />;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gestion des Parkings</h1>
                    <p className="text-slate-500">Cliquez sur un parking pour gérer ses zones et places</p>
                </div>
                <button
                    onClick={handleOpenCreate}
                    className="btn-primary flex items-center space-x-2 self-start md:self-auto"
                >
                    <Plus size={20} />
                    <span>Nouveau Parking</span>
                </button>
            </div>

            <div className="relative mb-6">
                <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Rechercher un parking..."
                    className="w-full bg-white border border-slate-200 pl-12 pr-4 py-2.5 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {parkings.length === 0 ? (
                        <div className="col-span-full bg-white border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center text-slate-500">
                            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <MapPin className="opacity-40 text-primary-600" size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Aucun parking trouvé</h3>
                            <p className="mt-2 text-slate-400 max-w-xs mx-auto">Commencez par créer votre premier parking pour gérer les places.</p>
                            <button onClick={handleOpenCreate} className="mt-6 text-primary-600 font-bold hover:underline">Créer un parking</button>
                        </div>
                    ) : (
                        parkings.map(parking => (
                            <div
                                key={parking.id}
                                onClick={() => setSelectedParkingId(parking.id)}
                                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl hover:shadow-slate-200 transition-all duration-300 cursor-pointer"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                                            <MapPin size={24} />
                                        </div>
                                        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={(e) => handleOpenEdit(e, parking)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                            <button onClick={(e) => handleDelete(e, parking.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-slate-900">{parking.name}</h3>
                                        <ChevronRight size={20} className="text-slate-300 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <p className="text-slate-500 text-sm mt-2 line-clamp-2">{parking.address}</p>

                                    <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Actif</span>
                                        </div>
                                        <span className="text-sm font-black text-slate-900">
                                            {parking.total_capacity} Places
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            <ParkingFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingParking}
            />
        </div>
    );
};

export default ParkingManager;
