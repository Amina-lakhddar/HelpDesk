import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Plus } from 'lucide-react';

function StatCard({ icon, label, value, color }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow flex items-center gap-4 border-l-4 ${color}`}>
      <div className="text-3xl">{icon}</div>

      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, isAdmin } = useAuth();

  const [stats, setStats] = useState(null);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    if (isAdmin()) {
      api.get('/admin/stats').then((res) => setStats(res.data));
    }

    api.get('/tickets').then((res) => {
      const data = res.data.data || res.data;
      setTickets(data.slice(0, 5));
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Bonjour, {user?.name} 👋
            </h1>

            <p className="text-gray-500 capitalize">Rôle: {user?.role}</p>
          </div>

          <Link
            to="/tickets/create"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            <Plus size={18} /> Nouveau Ticket
          </Link>
        </div>

        {isAdmin() && stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon="🎫"
              label="Total Tickets"
              value={stats.total_tickets}
              color="border-blue-500"
            />

            <StatCard
              icon="🟡"
              label="En attente"
              value={stats.open}
              color="border-yellow-500"
            />

            <StatCard
              icon="🔵"
              label="En cours"
              value={stats.en_cours}
              color="border-blue-400"
            />

            <StatCard
              icon="✅"
              label="Résolus"
              value={stats.resolu}
              color="border-green-500"
            />
          </div>
        )}

        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-800">Tickets Récents</h2>

            <Link to="/tickets" className="text-sm text-blue-600 hover:underline">
              Voir tout
            </Link>
          </div>

          {tickets.length === 0 ? (
            <p className="text-center text-gray-400 py-6">Aucun ticket</p>
          ) : (
            <div className="space-y-2">
              {tickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  to={`/tickets/${ticket.id}`}
                  className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition"
                >
                  <span className="font-medium text-gray-700">
                    {ticket.title}
                  </span>

                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      ticket.status === 'open'
                        ? 'bg-yellow-100 text-yellow-700'
                        : ticket.status === 'resolu'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}