import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import { Plus } from 'lucide-react';

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchTickets();
  }, [filterStatus]);

  const fetchTickets = async () => {
    try {
      const params = filterStatus ? { status: filterStatus } : {};

      const res = await api.get('/tickets', { params });

      setTickets(res.data.data || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Mes Tickets
          </h1>

          <Link
            to="/tickets/create"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            <Plus size={18} />
            Nouveau Ticket
          </Link>
        </div>

        <div className="flex gap-2 mb-6">
          {['', 'open', 'en_cours', 'resolu', 'ferme'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition
              ${
                filterStatus === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border hover:bg-gray-50'
              }`}
            >
              {s === ''
                ? 'Tous'
                : s === 'open'
                ? 'Ouvert'
                : s === 'en_cours'
                ? 'En cours'
                : s === 'resolu'
                ? 'Résolu'
                : 'Fermé'}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-2">🎫</p>
            <p>Aucun ticket trouvé</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="block bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {ticket.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                      {ticket.description}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      Par: {ticket.user?.name}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}