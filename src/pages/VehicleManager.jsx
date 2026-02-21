import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, Car, Tag } from 'lucide-react';

const VehicleManager = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newVehicle, setNewVehicle] = useState({ license_plate: '', vehicle_type: 'car' });

    const fetchVehicles = async () => {
        try {
            const res = await api.get('vehicles/');
            setVehicles(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            await api.post('vehicles/', newVehicle);
            setNewVehicle({ license_plate: '', vehicle_type: 'car' });
            fetchVehicles();
        } catch (err) {
            alert("Erreur lors de l'ajout du véhicule");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer ce véhicule ?")) {
            try {
                await api.delete(`vehicles/${id}/`);
                fetchVehicles();
            } catch (err) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Mes Véhicules</h1>
                <p className="text-slate-500">Gérez vos véhicules enregistrés pour un accès rapide</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                    <Plus size={20} className="text-primary-600" />
                    Enregistrer un nouveau véhicule
                </h3>
                <form onSubmit={handleAddVehicle} className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Tag className="absolute left-4 top-3 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Plaque d'immatriculation"
                            value={newVehicle.license_plate}
                            onChange={(e) => setNewVehicle({ ...newVehicle, license_plate: e.target.value.toUpperCase() })}
                            className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all uppercase font-mono"
                            required
                        />
                    </div>
                    <select
                        value={newVehicle.vehicle_type}
                        onChange={(e) => setNewVehicle({ ...newVehicle, vehicle_type: e.target.value })}
                        className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    >
                        <option value="car">Voiture</option>
                        <option value="motorcycle">Moto</option>
                        <option value="truck">Camion</option>
                    </select>
                    <button type="submit" className="btn-primary flex items-center justify-center space-x-2 px-8">
                        <Plus size={20} />
                        <span>Ajouter</span>
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading ? (
                    <div className="col-span-full text-center p-12 text-slate-400 font-medium">Chargement...</div>
                ) : vehicles.length === 0 ? (
                    <div className="col-span-full text-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 text-slate-500">
                        <Car size={48} className="mx-auto mb-4 opacity-20" />
                        <p>Vous n'avez pas encore de véhicule enregistré.</p>
                    </div>
                ) : (
                    vehicles.map(vehicle => (
                        <div key={vehicle.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="p-4 bg-primary-50 text-primary-600 rounded-2xl">
                                    <Car size={24} />
                                </div>
                                <div>
                                    <p className="text-xl font-black text-slate-900 tracking-wider font-mono uppercase">{vehicle.license_plate}</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{vehicle.vehicle_type}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(vehicle.id)}
                                className="p-3 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default VehicleManager;
