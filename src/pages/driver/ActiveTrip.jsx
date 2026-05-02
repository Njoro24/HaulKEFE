import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { SocketContext } from '../../context/SocketContext';
import axiosInstance from '../../api/axios';

export const ActiveTrip = () => {
  const { tripId } = useParams();
  const socket = useContext(SocketContext);
  const [trip, setTrip] = useState(null);
  const [status, setStatus] = useState('accepted');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrip();
    if (socket) {
      socket.emit('join_trip', tripId);
      socket.on('trip_status_changed', (data) => {
        if (data.tripId === tripId) {
          setStatus(data.status);
        }
      });
    }

    return () => {
      if (socket) socket.emit('leave_trip', tripId);
    };
  }, [tripId, socket]);

  const fetchTrip = async () => {
    try {
      const res = await axiosInstance.get(`/trips/${tripId}`);
      setTrip(res.data);
      setStatus(res.data.status);
    } catch (err) {
      console.error('Failed to fetch trip:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (newStatus) => {
    try {
      await axiosInstance.put(`/trips/${tripId}/status`, { status: newStatus });
      setStatus(newStatus);
      if (socket) {
        socket.emit('trip_status_update', { tripId, status: newStatus });
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!trip) return <div className="p-6">Trip not found</div>;

  const statuses = ['accepted', 'picked_up', 'in_transit', 'delivered'];
  const currentStatusIndex = statuses.indexOf(status);

  return (
    <div className="min-h-screen bg-light p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-dark mb-8 font-syne">Active Trip</h1>

        {/* Map Placeholder */}
        <div className="bg-gray-300 h-96 rounded-lg mb-8 flex items-center justify-center">
          <p className="text-gray-600">Google Map Integration Here</p>
        </div>

        {/* Trip Details */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-bold mb-4">Trip Details</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Shipper</p>
              <p className="font-bold">{trip.driver_name}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Cargo Type</p>
              <p className="font-bold">{trip.cargo_type === 'cold' ? '❄️ Cold Chain' : '📦 Standard'}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Weight</p>
              <p className="font-bold">{trip.weight_kg} kg</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Pickup</p>
              <p className="font-bold">{trip.pickup_location}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Destination</p>
              <p className="font-bold">{trip.destination}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Contact</p>
              <p className="font-bold">{trip.driver_phone}</p>
            </div>
          </div>
        </div>

        {/* Status Stepper */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-bold mb-4">Trip Status</h2>
          <div className="flex justify-between mb-8">
            {statuses.map((s, i) => (
              <div key={s} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${i <= currentStatusIndex ? 'bg-primary text-white' : 'bg-gray-300 text-gray-600'}`}>
                  {i + 1}
                </div>
                <p className="text-sm mt-2 capitalize">{s.replace('_', ' ')}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            {status === 'accepted' && (
              <button onClick={() => updateStatus('picked_up')} className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">
                Mark as Picked Up
              </button>
            )}
            {status === 'picked_up' && (
              <button onClick={() => updateStatus('in_transit')} className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">
                Start Transit
              </button>
            )}
            {status === 'in_transit' && (
              <button onClick={() => updateStatus('delivered')} className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">
                Mark as Delivered
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
