import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Ticket, LayoutDashboard, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Déconnecté');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-6">
        <span className="font-bold text-xl">🎫 HelpDesk</span>

        <Link
          to="/dashboard"
          className="flex items-center gap-1 hover:text-blue-200 text-sm"
        >
          <LayoutDashboard size={16} /> Dashboard
        </Link>

        <Link
          to="/tickets"
          className="flex items-center gap-1 hover:text-blue-200 text-sm"
        >
          <Ticket size={16} /> Tickets
        </Link>

        {isAdmin() && (
          <Link
            to="/admin/users"
            className="flex items-center gap-1 hover:text-blue-200 text-sm"
          >
            <Users size={16} /> Admin
          </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm">
          {user?.name}
          <span className="ml-2 bg-blue-500 text-xs px-2 py-0.5 rounded-full capitalize">
            {user?.role}
          </span>
        </span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1 hover:text-red-300 text-sm"
        >
          <LogOut size={16} /> Déconnexion
        </button>
      </div>
    </nav>
  );
}