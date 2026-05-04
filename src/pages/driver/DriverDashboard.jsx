import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { Truck, DollarSign, Package, Search } from 'lucide-react';
import axiosInstance from '../../api/axios';

export function DriverDashboard() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    totalTrips: 0,
    activeTrips: 0,
    totalEarnings: 0,
  });
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchStats();
    fetchTrips();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get('/profile');
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get('/drivers/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrips = async () => {
    try {
      const response = await axiosInstance.get('/trips');
      setTrips(response.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching trips:', error);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      delivered: 'bg-green-100 text-green-700',
      in_transit: 'bg-amber-100 text-amber-700',
      pending: 'bg-gray-100 text-gray-700',
      accepted: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return styles[status] || styles.pending;
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex h-screen bg-surface">
      <Sidebar role="driver" />
      
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <TopBar title="Dashboard" />
        
        <main className="flex-1 overflow-y-auto p-8">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Trips */}
            <div className="bg-white rounded-card shadow-card p-6 relative">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                  <Truck className="text-accent" size={24} />
                </div>
              </div>
              <p className="text-xs text-muted uppercase tracking-wide mb-2">Total Trips</p>
              <p className="text-3xl font-bold text-primary">{stats.totalTrips}</p>
            </div>

            {/* Active Trips */}
            <div className="bg-white rounded-card shadow-card p-6 relative">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                  <Package className="text-accent" size={24} />
                </div>
              </div>
              <p className="text-xs text-muted uppercase tracking-wide mb-2">Active Trips</p>
              <p className="text-3xl font-bold text-primary">{stats.activeTrips}</p>
            </div>

            {/* Total Earnings */}
            <div className="bg-white rounded-card shadow-card p-6 relative">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                  <DollarSign className="text-accent" size={24} />
                </div>
              </div>
              <p className="text-xs text-muted uppercase tracking-wide mb-2">Total Earnings</p>
              <p className="text-3xl font-bold text-primary">
                KES {stats.totalEarnings.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - My Trips */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-card shadow-card overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-bold font-heading text-dark">My Trips</h2>
                </div>
                
                {trips.length === 0 ? (
                  <div className="p-12 text-center">
                    <Truck className="mx-auto mb-4 text-gray-300" size={48} />
                    <p className="text-muted mb-4">No trips yet. Browse available cargo.</p>
                    <button
                      onClick={() => navigate('/driver/available-cargo')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-btn hover:bg-opacity-90 transition-colors font-medium"
                    >
                      <Search size={20} />
                      Browse Cargo
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-surface">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">
                            Trip
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">
                            Route
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">
                            Earnings
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {trips.map((trip, idx) => (
                          <tr key={trip.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-6 py-4 text-sm font-medium text-dark">
                              Trip #{trip.id.substring(0, 8)}
                            </td>
                            <td className="px-6 py-4 text-sm text-muted">
                              {trip.pickup_location} → {trip.destination}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-3 py-1 rounded-badge text-xs font-medium ${getStatusBadge(trip.status)}`}>
                                {trip.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-dark">
                              KES {trip.offered_price?.toLocaleString() || '0'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* My Profile Card */}
              <div className="bg-white rounded-card shadow-card p-6">
                <h3 className="text-lg font-bold font-heading text-dark mb-4">My Profile</h3>
                
                {profile ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      {profile.profilePhoto ? (
                        <img
                          src={profile.profilePhoto}
                          alt={profile.fullName}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
                          {getInitials(profile.fullName)}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-dark">{profile.fullName}</p>
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-badge mt-1 ${
                          profile.verificationStatus === 'verified'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>
                          {profile.verificationStatus === 'verified' ? 'Verified Driver' : 'Pending Verification'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <p className="text-muted">Truck Type</p>
                        <p className="text-dark font-medium capitalize">{profile.truckType}</p>
                      </div>
                      <div>
                        <p className="text-muted">Capacity</p>
                        <p className="text-dark font-medium">{profile.capacityKg} kg</p>
                      </div>
                      <div>
                        <p className="text-muted">Rating</p>
                        <p className="text-dark font-medium">{profile.ratingAvg?.toFixed(1) || 'N/A'} ⭐</p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate('/profile')}
                      className="w-full px-4 py-2 border border-primary text-primary rounded-btn hover:bg-primary-light transition-colors font-medium text-sm"
                    >
                      View Full Profile
                    </button>
                  </div>
                ) : (
                  <div className="animate-pulse space-y-4">
                    <div className="h-16 bg-gray-200 rounded-full w-16"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                )}
              </div>

              {/* Quick Actions Card */}
              <div className="bg-white rounded-card shadow-card p-6">
                <h3 className="text-lg font-bold font-heading text-dark mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/driver/available-cargo')}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent text-white rounded-btn hover:bg-opacity-90 transition-colors font-medium"
                  >
                    <Search size={20} />
                    Browse Cargo
                  </button>
                  
                  <button
                    onClick={() => navigate('/driver/trips')}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-primary text-primary rounded-btn hover:bg-primary-light transition-colors font-medium"
                  >
                    <Truck size={20} />
                    View All Trips
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
