import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Car, Lock, User } from 'lucide-react';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            setError('Identifiants invalides');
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
                    <p className="text-slate-400 mt-2">Connectez-vous pour gérer votre parking</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg text-center">{error}</div>}

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 block">Utilisateur</label>
                        <div className="relative">
                            <User className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                                placeholder="Votre nom d'utilisateur"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 block">Mot de passe</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 font-semibold">
                        Se connecter
                    </button>
                </form>

                <p className="text-center text-slate-500 text-sm">
                    Pas de compte ? <Link to="/register" className="text-primary-400 hover:underline">S'inscrire</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
