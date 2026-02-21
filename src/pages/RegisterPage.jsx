import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Car, Lock, User, Mail } from 'lucide-react';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        first_name: '',
        last_name: '',
        role: 'client'
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data ? JSON.stringify(err.response.data) : 'Erreur lors de l\'inscription');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900 p-4">
            <div className="w-full max-w-md glass-morphism rounded-2xl p-8 space-y-8">
                <div className="text-center">
                    <div className="inline-flex p-3 rounded-xl bg-primary-600/20 text-primary-400 mb-4">
                        <Car size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-white">ParkMaster</h1>
                    <p className="text-slate-400 mt-2">Créez votre compte pour commencer</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">{error}</div>}

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-300">Rôle</label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full bg-slate-800/50 border border-slate-700 text-white px-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                            required
                        >
                            <option value="client">Client (Conducteur)</option>
                            <option value="manager">Gestionnaire de Parking</option>
                            <option value="admin">Administrateur Système</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-300">Prénom</label>
                            <input
                                type="text"
                                value={formData.first_name}
                                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white px-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-300">Nom</label>
                            <input
                                type="text"
                                value={formData.last_name}
                                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white px-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-300">Utilisateur</label>
                        <div className="relative">
                            <User className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-300">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-300">Mot de passe</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 font-semibold mt-4">
                        S'inscrire
                    </button>
                </form>

                <p className="text-center text-slate-500 text-sm">
                    Déjà un compte ? <Link to="/login" className="text-primary-400 hover:underline">Se connecter</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
