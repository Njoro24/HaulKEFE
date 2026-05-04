import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ProfileSidebar from '../components/profile/ProfileSidebar';
import ProfileTabs from '../components/profile/ProfileTabs';
import ChangeRequestModal from '../components/profile/ChangeRequestModal';
import axios from '../api/axios';

export default function ProfilePage() {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [changeRequests, setChangeRequests] = useState([]);
  const [showChangeModal, setShowChangeModal] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [currentValue, setCurrentValue] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchProfileData();
    fetchChangeRequests();
  }, [user, navigate]);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/profile');
      setProfileData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchChangeRequests = async () => {
    try {
      const response = await axios.get('/profile/change-requests');
      setChangeRequests(response.data);
    } catch (err) {
      console.error('Error fetching change requests:', err);
    }
  };

  const openChangeRequest = (field, value) => {
    setSelectedField(field);
    setCurrentValue(value);
    setShowChangeModal(true);
  };

  const closeChangeModal = () => {
    setShowChangeModal(false);
    setSelectedField(null);
    setCurrentValue(null);
  };

  const handleChangeRequestSubmit = async (newValue, reason) => {
    try {
      await axios.post('/profile/change-requests', {
        field: selectedField,
        currentValue,
        newValue,
        reason,
      });
      
      // Refresh change requests
      await fetchChangeRequests();
      closeChangeModal();
      
      // Show success toast (you can implement a toast system)
      alert('Change request submitted. Pending admin approval.');
    } catch (err) {
      alert('Error submitting change request: ' + (err.response?.data?.error || err.message));
    }
  };

  const hasPendingRequest = (field) => {
    return changeRequests.some(
      (req) => req.field === field && req.status === 'pending'
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-haulke mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-primary-haulke text-white rounded-lg hover:bg-opacity-90"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <p className="text-gray-600">No profile data found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header Banner */}
      <div className="bg-primary-haulke text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold font-heading">My Profile</h1>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user.role === 'driver' 
                  ? profileData.verificationStatus === 'verified' 
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                  : 'bg-green-100 text-green-700'
              }`}>
                {user.role === 'driver' 
                  ? profileData.verificationStatus === 'verified' 
                    ? 'Verified'
                    : 'Pending Verification'
                  : 'Active'}
              </span>
            </div>
          </div>
        </div>

        {/* Verification Notice for Drivers */}
        {user.role === 'driver' && profileData.verificationStatus === 'pending' && (
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mx-4 sm:mx-6 lg:mx-8 mb-4 rounded">
            <p className="text-amber-800 text-sm">
              Your driver account is pending verification. You will be notified within 24 hours once the HaulKE team reviews your documents.
            </p>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ProfileSidebar
              profileData={profileData}
              user={user}
              onRequestChange={openChangeRequest}
            />
          </div>

          {/* Tabs */}
          <div className="lg:col-span-2">
            <ProfileTabs
              profileData={profileData}
              user={user}
              changeRequests={changeRequests}
              hasPendingRequest={hasPendingRequest}
              onRequestChange={openChangeRequest}
            />
          </div>
        </div>
      </div>

      {/* Change Request Modal */}
      {showChangeModal && (
        <ChangeRequestModal
          field={selectedField}
          currentValue={currentValue}
          onClose={closeChangeModal}
          onSubmit={handleChangeRequestSubmit}
          profileData={profileData}
          user={user}
        />
      )}
    </div>
  );
}
