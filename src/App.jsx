import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import api from './services/api';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Layout from './components/Layout';
import ParkingManager from './pages/ParkingManager';
import EntryExitPage from './pages/EntryExitPage';
import VehicleManager from './pages/VehicleManager';
import PaymentHistory from './pages/PaymentHistory';
import UserManager from './pages/UserManager';
import TariffManager from './pages/TariffManager';
import ReservationPage from './pages/ReservationPage';
import ManagerReports from './pages/ManagerReports';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    occupation_rate: '0%',
    free_spots: 0,
    daily_revenue: '0 €',
    monthly_revenue: '0 €',
    recent_activity: []
  });
  const [loading, setLoading] = useState(true);

  const chartData = [
    { name: 'Lun', revenue: 400 },
    { name: 'Mar', revenue: 300 },
    { name: 'Mer', revenue: 600 },
    { name: 'Jeu', revenue: 800 },
    { name: 'Ven', revenue: 500 },
    { name: 'Sam', revenue: 900 },
    { name: 'Dim', revenue: 700 },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('stationings/stats/');
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="p-8 text-center text-slate-400">Chargement des données...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Bonjour, {user?.first_name || user?.username}</h1>
          <p className="text-slate-500">Voici l'aperçu de votre activité aujourd'hui.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Occupation" value={stats.occupation_rate} trend="+2.4%" color="primary" />
        <StatCard title="Places Libres" value={stats.free_spots} trend="-4" color="green" />
        <StatCard title="Revenu Journalier" value={stats.daily_revenue} trend="+12%" color="indigo" />
        <StatCard title="Revenu Mensuel" value={stats.monthly_revenue} trend="+5%" color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-xl mb-6">Flux de Revenus</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-xl">Derniers Mouvements</h3>
          </div>
          <div className="space-y-4">
            {stats.recent_activity.length === 0 ? (
              <p className="text-center p-8 text-slate-400 italic">Aucune activité récente.</p>
            ) : (
              stats.recent_activity.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600">
                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                        <circle cx="7" cy="17" r="2" />
                        <path d="M9 17h6" />
                        <circle cx="17" cy="17" r="2" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{item.vehicle_plate}</p>
                      <p className="text-xs text-slate-500">{new Date(item.entry_time).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">Place {item.spot_number || '--'}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, color }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
    <div className="relative z-10">
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <div className="flex items-end justify-between mt-2">
        <p className="text-3xl font-black text-slate-900 tracking-tight">{value}</p>
        <div className={`text-xs font-bold px-2 py-1 rounded-lg ${trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trend}
        </div>
      </div>
    </div>
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-${color}-500/5 rounded-full group-hover:scale-150 transition-transform duration-500`}></div>
  </div>
);

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="users" element={<ProtectedRoute roles={['admin', 'manager']}><UserManager /></ProtectedRoute>} />
            <Route path="parkings" element={<ProtectedRoute roles={['admin', 'manager']}><ParkingManager /></ProtectedRoute>} />
            <Route path="tariffs" element={<ProtectedRoute roles={['admin', 'manager']}><TariffManager /></ProtectedRoute>} />
            <Route path="reports" element={<ProtectedRoute roles={['admin', 'manager']}><ManagerReports /></ProtectedRoute>} />
            <Route path="stationing" element={<ProtectedRoute roles={['admin', 'manager']}><EntryExitPage /></ProtectedRoute>} />
            <Route path="reserve" element={<ReservationPage />} />
            <Route path="vehicles" element={<VehicleManager />} />
            <Route path="history" element={<PaymentHistory />} />
            <Route path="settings" element={<div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold mb-4">Configuration Globale</h2>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <p className="text-slate-600 mb-4">Statut global du système : <span className="text-green-600 font-bold">ACTIF</span></p>
                <button className="btn-primary">Désactiver le système</button>
              </div>
            </div>} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
