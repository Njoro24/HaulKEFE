import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axios';

export const DriverDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ trips: 0, earned: 0, rating: 0 });
  const [cargo, setCargo] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [cargoRes] = await Promise.all([
        axiosInstance.get('/cargo'),
      ]);
      setCargo(cargoRes.data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptJob = async (cargoId) => {
    try {
      await axiosInstance.post('/trips', { cargo_id: cargoId });
      setCargo(cargo.filter(c => c.id !== cargoId));
    } catch (err) {
      console.error('Failed to accept job:', err);
    }
  };

  const filteredCargo = filter === 'all' ? cargo : cargo.filter(c => c.cargo_type === filter);

  return (
    <div className="min-h-screen bg-light p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark font-syne">Welcome, {user?.name}</h1>
          <p className="text-gray-600">Verified Driver ✓</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Trips Completed</p>
            <p className="text-3xl font-bold text-primary">{stats.trips}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Total Earned</p>
            <p className="text-3xl font-bold text-primary">KES {stats.earned}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Average Rating</p>
            <p className="text-3xl font-bold text-primary">⭐ {stats.rating}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-primary text-white' : 'bg-white text-primary border-2 border-primary'}`}
          >
            All Cargo
          </button>
          <button
            onClick={() => setFilter('cold')}
            className={`px-4 py-2 rounded-lg ${filter === 'cold' ? 'bg-primary text-white' : 'bg-white text-primary border-2 border-primary'}`}
          >
            Cold Chain
          </button>
          <button
            onClick={() => setFilter('standard')}
            className={`px-4 py-2 rounded-lg ${filter === 'standard' ? 'bg-accent text-white' : 'bg-white text-accent border-2 border-accent'}`}
          >
            Standard
          </button>
        </div>

        {/* Cargo Listings */}
        <div className="space-y-4">
          {loading ? (
            <p>Loading...</p>
          ) : filteredCargo.length === 0 ? (
            <p className="text-gray-600">No cargo available</p>
          ) : (
            filteredCargo.map(c => (
              <div key={c.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${c.cargo_type === 'cold' ? 'bg-primary text-white' : 'bg-accent text-white'}`}>
                      {c.cargo_type === 'cold' ? '❄️ Cold Chain' : '📦 Standard'}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary">KES {c.offered_price}</p>
                </div>
                <p className="text-gray-600 mb-2">{c.description}</p>
                <p className="text-sm text-gray-500 mb-4">Weight: {c.weight_kg} kg</p>
                <p className="text-sm mb-2"><strong>Pickup:</strong> {c.pickup_location}</p>
                <p className="text-sm mb-4"><strong>Destination:</strong> {c.destination}</p>
                <button
                  onClick={() => handleAcceptJob(c.id)}
                  className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90"
                >
                  Accept Job
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
