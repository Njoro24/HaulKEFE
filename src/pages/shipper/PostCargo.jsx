import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { Snowflake, Package, Upload, X } from 'lucide-react';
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

  const removePhoto = (index) => {
    setPhotos(photos.filter((_, i) => i !== index));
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
    <div className="flex h-screen bg-off-white">
      <Sidebar role="shipper" />
      
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <TopBar title="Post Cargo" />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map(s => (
                <div 
                  key={s} 
                  className={`flex-1 h-2 rounded-full transition-colors ${
                    s <= step ? 'bg-accent-haulke' : 'bg-gray-300'
                  }`}
                ></div>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8">
              {step === 1 ? (
                <div>
                  <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Select Cargo Type</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Cold Chain */}
                    <button
                      onClick={() => { setCargoType('cold'); setStep(2); }}
                      className={`p-8 border-2 rounded-xl text-center transition-all hover:shadow-md ${
                        cargoType === 'cold' 
                          ? 'border-primary-haulke bg-green-50' 
                          : 'border-gray-300 hover:border-primary-haulke'
                      }`}
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                        <Snowflake className="text-blue-600" size={32} />
                      </div>
                      <h3 className="font-bold text-lg mb-2">Cold Chain</h3>
                      <p className="text-sm text-gray-600">Perishable goods, produce, dairy, frozen items</p>
                    </button>

                    {/* Standard Cargo */}
                    <button
                      onClick={() => { setCargoType('standard'); setStep(2); }}
                      className={`p-8 border-2 rounded-xl text-center transition-all hover:shadow-md ${
                        cargoType === 'standard' 
                          ? 'border-accent-haulke bg-amber-50' 
                          : 'border-gray-300 hover:border-accent-haulke'
                      }`}
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
                        <Package className="text-accent-haulke" size={32} />
                      </div>
                      <h3 className="font-bold text-lg mb-2">Standard Cargo</h3>
                      <p className="text-sm text-gray-600">Bales, tools, hardware, construction materials</p>
                    </button>
                  </div>
                </div>
              ) : step === 2 ? (
                <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-6">
                  <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Cargo Details</h2>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cargo Description *
                    </label>
                    <textarea
                      name="description"
                      placeholder="Describe your cargo in detail..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                      rows="4"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Weight (kg) *
                      </label>
                      <input
                        type="number"
                        name="weight_kg"
                        placeholder="e.g., 500"
                        value={formData.weight_kg}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Offered Price (KES) *
                      </label>
                      <input
                        type="number"
                        name="offered_price"
                        placeholder="e.g., 15000"
                        value={formData.offered_price}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pickup Location *
                    </label>
                    <input
                      type="text"
                      name="pickup_location"
                      placeholder="e.g., Nairobi CBD, Moi Avenue"
                      value={formData.pickup_location}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination *
                    </label>
                    <input
                      type="text"
                      name="destination"
                      placeholder="e.g., Mombasa, Kilindini Road"
                      value={formData.destination}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pickup Date & Time *
                    </label>
                    <input
                      type="datetime-local"
                      name="pickup_time"
                      value={formData.pickup_time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Instructions
                    </label>
                    <textarea
                      name="special_instructions"
                      placeholder="e.g., Handle with care, keep refrigerated, fragile items..."
                      value={formData.special_instructions}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-haulke"
                      rows="3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cargo Photos (2-4 required) *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-haulke transition-colors cursor-pointer">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-input"
                      />
                      <label htmlFor="photo-input" className="cursor-pointer">
                        <Upload className="mx-auto mb-3 text-gray-400" size={40} />
                        <p className="text-primary-haulke font-medium mb-1">Upload cargo photos</p>
                        <p className="text-sm text-gray-500">PNG, JPG up to 10MB each</p>
                      </label>
                    </div>

                    {photos.length > 0 && (
                      <div className="grid grid-cols-4 gap-4 mt-4">
                        {photos.map((photo, i) => (
                          <div key={i} className="relative group">
                            <img 
                              src={URL.createObjectURL(photo)} 
                              alt={`Photo ${i + 1}`} 
                              className="w-full h-24 object-cover rounded-lg" 
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(i)}
                              className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)} 
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 px-6 py-3 bg-accent-haulke text-white rounded-lg hover:bg-opacity-90 font-medium transition-colors"
                    >
                      Continue to Review
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Review & Confirm</h2>

                  <div className="bg-off-white rounded-lg p-6 space-y-4">
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                      {cargoType === 'cold' ? (
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <Snowflake className="text-blue-600" size={24} />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                          <Package className="text-accent-haulke" size={24} />
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500">Cargo Type</p>
                        <p className="font-bold">{cargoType === 'cold' ? 'Cold Chain' : 'Standard Cargo'}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Weight</p>
                        <p className="font-medium">{formData.weight_kg} kg</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Offered Price</p>
                        <p className="font-medium">KES {Number(formData.offered_price).toLocaleString()}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Description</p>
                      <p className="font-medium">{formData.description}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Route</p>
                      <p className="font-medium">{formData.pickup_location} → {formData.destination}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Pickup Time</p>
                      <p className="font-medium">{new Date(formData.pickup_time).toLocaleString()}</p>
                    </div>

                    {formData.special_instructions && (
                      <div>
                        <p className="text-sm text-gray-500">Special Instructions</p>
                        <p className="font-medium">{formData.special_instructions}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Photos ({photos.length})</p>
                      <div className="grid grid-cols-4 gap-2">
                        {photos.map((photo, i) => (
                          <img 
                            key={i}
                            src={URL.createObjectURL(photo)} 
                            alt={`Photo ${i + 1}`} 
                            className="w-full h-20 object-cover rounded-lg" 
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setStep(2)} 
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      type="submit" 
                      disabled={loading} 
                      className="flex-1 px-6 py-3 bg-primary-haulke text-white rounded-lg hover:bg-opacity-90 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Posting...' : 'Post Cargo'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
