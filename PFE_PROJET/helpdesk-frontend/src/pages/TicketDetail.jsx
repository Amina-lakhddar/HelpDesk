import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import toast from 'react-hot-toast';
import { ArrowLeft, Send } from 'lucide-react';

export default function TicketDetail() {
  const { id } = useParams();

  const { user, isAdmin, isTechnicien } = useAuth();

  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const fetchTicket = async () => {
    const res = await api.get(`/tickets/${id}`);
    setTicket(res.data);
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    setSending(true);

    try {
      await api.post(`/tickets/${id}/comments`, {
        body: comment,
      });

      setComment('');
      fetchTicket();

      toast.success('Commentaire ajouté');
    } catch {
      toast.error('Erreur');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    await api.put(`/tickets/${id}`, {
      status: newStatus,
    });

    fetchTicket();

    toast.success('Status mis à jour');
  };

  if (!ticket) {
    return (
      <div className="flex h-screen items-center justify-center">
        Chargement...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 mb-4 hover:text-gray-700"
        >
          <ArrowLeft size={16} />
          Retour
        </button>

        <div className="bg-white rounded-2xl p-6 shadow mb-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-xl font-bold text-gray-800">
              {ticket.title}
            </h1>

            <div className="flex gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
          </div>

          <p className="text-gray-600 mb-4">
            {ticket.description}
          </p>

          <div className="text-sm text-gray-400 flex gap-4">
            <span>Créé par: {ticket.user?.name}</span>

            {ticket.technicien && (
              <span>
                Technicien: {ticket.technicien?.name}
              </span>
            )}

            {ticket.category && (
              <span>
                Catégorie: {ticket.category?.name}
              </span>
            )}
          </div>

          {(isAdmin() || isTechnicien()) && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Changer le status:
              </p>

              <div className="flex gap-2">
                {[
                  'open',
                  'en_cours',
                  'resolu',
                  'ferme',
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={`px-3 py-1 rounded-lg text-sm border transition
                    ${
                      ticket.status === s
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {s === 'open'
                      ? 'Ouvert'
                      : s === 'en_cours'
                      ? 'En cours'
                      : s === 'resolu'
                      ? 'Résolu'
                      : 'Fermé'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="font-bold text-gray-800 mb-4">
            Commentaires ({ticket.comments?.length || 0})
          </h2>

          <div className="space-y-3 mb-6">
            {ticket.comments?.map((c) => (
              <div
                key={c.id}
                className={`p-3 rounded-xl text-sm
                ${
                  c.user_id === user.id
                    ? 'bg-blue-50 ml-8'
                    : 'bg-gray-50 mr-8'
                }`}
              >
                <p className="font-medium text-gray-700">
                  {c.user?.name}
                </p>

                <p className="text-gray-600 mt-1">
                  {c.body}
                </p>

                <p className="text-gray-400 text-xs mt-1">
                  {new Date(c.created_at).toLocaleString(
                    'fr-FR'
                  )}
                </p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleComment}
            className="flex gap-3"
          >
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Écrire un commentaire..."
              className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <button
              type="submit"
              disabled={sending}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}