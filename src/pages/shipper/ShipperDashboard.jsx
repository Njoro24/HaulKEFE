import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axios';

export const ShipperDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ posted: 0, active: 0, spent: 0 });
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axiosInstance.get('/trips/my');
      setShipments(res.data);
      setStats({
        posted: res.data.length,
        active: res.data.filter(s => s.status !== 'delivered').length,
        spent: res.data.reduce((sum, s) => sum + (s.offered_price || 0), 0),
      });
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark font-syne">Welcome, {user?.name}</h1>
          <p className="text-gray-600">Manage your shipments</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Shipments Posted</p>
            <p className="text-3xl font-bold text-primary">{stats.posted}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Active Shipments</p>
            <p className="text-3xl font-bold text-primary">{stats.active}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-primary">KES {stats.spent}</p>
          </div>
        </div>

        {/* Quick Action */}
        <div className="mb-8">
          <Link to="/shipper/post-cargo" className="inline-block px-8 py-3 bg-accent text-white rounded-lg hover:bg-opacity-90 font-bold">
            + Post New Cargo
          </Link>
        </div>

        {/* Shipments List */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Active Shipments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold">Cargo Type</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Route</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="px-6 py-4 text-center">Loading...</td></tr>
                ) : shipments.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-4 text-center text-gray-600">No shipments yet</td></tr>
                ) : (
                  shipments.map(s => (
                    <tr key={s.id} className="border-t hover:bg-light">
                      <td className="px-6 py-4">{s.cargo_type === 'cold' ? '❄️ Cold' : '📦 Standard'}</td>
                      <td className="px-6 py-4 text-sm">{s.pickup_location} → {s.destination}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${s.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold">KES {s.offered_price}</td>
                      <td className="px-6 py-4">
                        <Link to={`/shipper/track/${s.id}`} className="text-primary hover:underline">Track</Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
