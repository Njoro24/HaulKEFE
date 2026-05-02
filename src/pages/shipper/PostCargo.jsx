import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axios';

export const PostCargo = () => {
  const [step, setStep] = useState(1);
  const [cargoType, setCargoType] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    weight_kg: '',
    pickup_location: '',
    destination: '',
    pickup_time: '',
    special_instructions: '',
    offered_price: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    setPhotos([...photos, ...files].slice(0, 4));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (photos.length < 2) {
      alert('Please upload at least 2 photos');
      return;
    }

    setLoading(true);
    try {
      const formDataObj = new FormData();
      formDataObj.append('cargo_type', cargoType);
      Object.keys(formData).forEach(key => {
        formDataObj.append(key, formData[key]);
      });
      photos.forEach(photo => formDataObj.append('photos', photo));

      await axiosInstance.post('/cargo', formDataObj, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      navigate('/shipper/dashboard');
    } catch (err) {
      console.error('Failed to post cargo:', err);
      alert('Failed to post cargo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-dark mb-8 font-syne">Post Cargo</h1>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-2 rounded ${s <= step ? 'bg-accent' : 'bg-gray-300'}`}></div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-lg shadow">
          {step === 1 ? (
            <div>
              <h2 className="text-xl font-bold mb-6">Select Cargo Type</h2>
              <div className="space-y-4">
                <button
                  onClick={() => { setCargoType('cold'); setStep(2); }}
                  className={`w-full p-6 border-2 rounded-lg text-center transition ${
                    cargoType === 'cold' ? 'border-primary bg-light' : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  <div className="text-3xl mb-2">❄️</div>
                  <h3 className="font-bold">Cold Chain</h3>
                  <p className="text-sm text-gray-600">Perishable goods, produce, dairy</p>
                </button>

                <button
                  onClick={() => { setCargoType('standard'); setStep(2); }}
                  className={`w-full p-6 border-2 rounded-lg text-center transition ${
                    cargoType === 'standard' ? 'border-accent bg-yellow-50' : 'border-gray-300 hover:border-accent'
                  }`}
                >
                  <div className="text-3xl mb-2">📦</div>
                  <h3 className="font-bold">Standard Cargo</h3>
                  <p className="text-sm text-gray-600">Bales, tools, hardware, materials</p>
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-4">
              <h2 className="text-xl font-bold mb-6">Cargo Details</h2>

              <textarea
                name="description"
                placeholder="Describe your cargo"
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                rows="3"
              />

              <input
                type="number"
                name="weight_kg"
                placeholder="Weight (kg)"
                value={formData.weight_kg}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <input
                type="text"
                name="pickup_location"
                placeholder="Pickup location"
                value={formData.pickup_location}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <input
                type="text"
                name="destination"
                placeholder="Destination"
                value={formData.destination}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <input
                type="datetime-local"
                name="pickup_time"
                value={formData.pickup_time}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <textarea
                name="special_instructions"
                placeholder="Special instructions (e.g., fragile, keep refrigerated)"
                value={formData.special_instructions}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                rows="2"
              />

              <input
                type="number"
                name="offered_price"
                placeholder="Offered price (KES)"
                value={formData.offered_price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <div className="border-2 border-dashed border-accent rounded-lg p-8 text-center cursor-pointer hover:bg-yellow-50 transition">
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
                  <p className="text-accent font-bold">Upload cargo photos (2-4)</p>
                </label>
              </div>

              {photos.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {photos.map((photo, i) => (
                    <div key={i} className="relative">
                      <img src={URL.createObjectURL(photo)} alt={`Photo ${i}`} className="w-full h-20 object-cover rounded" />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 px-4 py-2 border-2 border-accent text-accent rounded-lg hover:bg-yellow-50">
                  Back
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-opacity-90">
                  Continue
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-bold mb-6">Review & Confirm</h2>

              <div className="bg-light p-4 rounded-lg space-y-2">
                <p><strong>Cargo Type:</strong> {cargoType === 'cold' ? '❄️ Cold Chain' : '📦 Standard'}</p>
                <p><strong>Description:</strong> {formData.description}</p>
                <p><strong>Weight:</strong> {formData.weight_kg} kg</p>
                <p><strong>Route:</strong> {formData.pickup_location} → {formData.destination}</p>
                <p><strong>Offered Price:</strong> KES {formData.offered_price}</p>
                <p><strong>Photos:</strong> {photos.length} uploaded</p>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(2)} className="flex-1 px-4 py-2 border-2 border-accent text-accent rounded-lg hover:bg-yellow-50">
                  Back
                </button>
                <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50">
                  {loading ? 'Posting...' : 'Post Cargo'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
