import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';

export default function UserManagement() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/admin/users').then((res) => {
      setUsers(res.data);
    });
  }, []);

  const changeRole = async (userId, role) => {
    await api.put(`/admin/users/${userId}/role`, { role });

    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, role } : user
      )
    );

    toast.success('Rôle mis à jour');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Gestion des Utilisateurs
        </h1>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-600">
                  Nom
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-600">
                  Email
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-600">
                  Rôle actuel
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-600">
                  Changer rôle
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {user.name}
                  </td>

                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {user.email}
                  </td>

                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        changeRole(user.id, e.target.value)
                      }
                      className="border rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="employe">Employé</option>
                      <option value="technicien">Technicien</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}