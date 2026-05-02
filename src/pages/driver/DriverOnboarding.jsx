import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axios';

export const DriverOnboarding = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('pending');
  const navigate = useNavigate();

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    setPhotos([...photos, ...files]);
  };

  const handleSubmit = async () => {
    if (photos.length < 3) {
      alert('Please upload at least 3 truck photos');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      photos.forEach(photo => formData.append('photos', photo));

      await axiosInstance.post('/drivers/photos', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setStatus('under_review');
      setTimeout(() => navigate('/driver/dashboard'), 2000);
    } catch (err) {
      console.error('Upload failed:', err);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-dark mb-8 font-syne">Complete Your Profile</h1>

        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Upload Truck Photos</h2>
          <p className="text-gray-600 mb-6">Please upload 3 photos of your truck. Ensure the number plate is clearly visible.</p>

          <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center mb-6 cursor-pointer hover:bg-light transition">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="photo-input"
            />
            <label htmlFor="photo-input" className="cursor-pointer">
              <p className="text-2xl mb-2">📸</p>
              <p className="text-primary font-bold">Click to upload or drag and drop</p>
              <p className="text-gray-600 text-sm">PNG, JPG up to 10MB</p>
            </label>
          </div>

          {photos.length > 0 && (
            <div className="mb-6">
              <p className="font-bold mb-4">Selected photos ({photos.length})</p>
              <div className="grid grid-cols-3 gap-4">
                {photos.map((photo, i) => (
                  <div key={i} className="relative">
                    <img src={URL.createObjectURL(photo)} alt={`Photo ${i}`} className="w-full h-24 object-cover rounded" />
                    <button
                      onClick={() => setPhotos(photos.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {status === 'under_review' && (
            <div className="bg-green-100 text-green-700 p-4 rounded mb-6">
              ✓ Photos submitted for verification. You'll be notified once approved.
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading || photos.length < 3}
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 disabled:opacity-50"
          >
            {loading ? 'Uploading...' : 'Submit for Verification'}
          </button>
        </div>
      </div>
    </div>
  );
};
