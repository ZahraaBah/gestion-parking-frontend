import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { User, Trash2, Edit2, Shield, Search } from 'lucide-react';

const UserManager = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await api.get('users/');
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer cet utilisateur ?")) {
            try {
                await api.delete(`users/${id}/`);
                fetchUsers();
            } catch (err) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    const handleUpdateRole = async (user, newRole) => {
        try {
            await api.patch(`users/${user.id}/`, { role: newRole });
            fetchUsers();
        } catch (err) {
            alert("Erreur lors de la mise à jour du rôle");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gestion des Utilisateurs</h1>
                    <p className="text-slate-500">Gérez les comptes et les permissions du système</p>
                </div>
            </div>

            <div className="relative mb-6">
                <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Rechercher un utilisateur (nom, email)..."
                    className="w-full bg-white border border-slate-200 pl-12 pr-4 py-2.5 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Utilisateur</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Rôle</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Statut</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr><td colSpan="4" className="text-center py-12 text-slate-400">Chargement...</td></tr>
                        ) : users.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                                            {user.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{user.username}</p>
                                            <p className="text-xs text-slate-500">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <select
                                        value={user.role}
                                        onChange={(e) => handleUpdateRole(user, e.target.value)}
                                        className="bg-transparent border-none text-sm font-semibold text-slate-700 focus:ring-0 cursor-pointer hover:text-primary-600 transition-colors"
                                    >
                                        <option value="admin">Administrateur</option>
                                        <option value="manager">Gestionnaire</option>
                                        <option value="client">Client</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        Actif
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManager;
