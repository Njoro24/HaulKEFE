import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import HaulKELogo from '../components/HaulKELogo';
import { Eye, EyeOff } from 'lucide-react';
import axiosInstance from '../api/axios';

const KENYA_COUNTIES = [
  'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita-Taveta', 'Garissa', 'Wajir', 'Mandera', 'Marsabit',
  'Isiolo', 'Meru', 'Tharaka-Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua', 'Nyeri', 'Kirinyaga',
  'Murang\'a', 'Kiambu', 'Turkana', 'West Pokot', 'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo-Marakwet',
  'Nandi', 'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho', 'Bomet', 'Kakamega', 'Vihiga',
  'Bungoma', 'Busia', 'Siaya', 'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
];

const CARGO_TYPES = [
  'Fresh Produce', 'Dairy & Meat', 'Fish & Seafood', 'Flowers', 'Pharmaceuticals',
  'Bales & Textiles', 'Hardware & Tools', 'Building Materials', 'General Merchandise'
];

export const RegisterPage = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    profilePhoto: null,
    businessName: '',
    truckType: 'standard',
    capacity: '',
    primaryRoute: '',
    truckPhotos: [null, null, null],
    cargoTypes: [],
    county: '',
    nationalId: '',
    idDocument: null,
  });

  const validatePassword = (pwd) => {
    const checks = {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[!@#$%^&*]/.test(pwd),
    };
    return checks;
  };

  const getPasswordStrength = (pwd) => {
    const checks = validatePassword(pwd);
    const passedChecks = Object.values(checks).filter(Boolean).length;
    if (passedChecks <= 2) return 'weak';
    if (passedChecks <= 3) return 'fair';
    if (passedChecks <= 4) return 'strong';
    return 'very strong';
  };

  const validateNationalId = (id) => {
    const numOnly = /^\d{7,8}$/.test(id);
    return numOnly;
  };

  const validatePhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    return (cleaned.startsWith('07') || cleaned.startsWith('254')) && cleaned.length === 10;
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Phone must start with 07 or +254 and be 10 digits';

    if (!formData.password) newErrors.password = 'Password is required';
    else {
      const checks = validatePassword(formData.password);
      if (!checks.length) newErrors.password = 'Password must be at least 8 characters';
      else if (!checks.uppercase) newErrors.password = 'Password must contain an uppercase letter';
      else if (!checks.lowercase) newErrors.password = 'Password must contain a lowercase letter';
      else if (!checks.number) newErrors.password = 'Password must contain a number';
      else if (!checks.special) newErrors.password = 'Password must contain a special character (!@#$%^&*)';
    }

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (!formData.profilePhoto) newErrors.profilePhoto = 'Profile photo is required';

    if (role === 'shipper' && !formData.county) newErrors.county = 'County is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (role === 'driver') {
      if (!formData.capacity) newErrors.capacity = 'Capacity is required';
      else if (formData.capacity < 1 || formData.capacity > 100) newErrors.capacity = 'Capacity must be between 1 and 100 tonnes';

      if (!formData.primaryRoute.trim()) newErrors.primaryRoute = 'Primary route is required';

      if (!formData.truckPhotos[0] || !formData.truckPhotos[1] || !formData.truckPhotos[2]) {
        newErrors.truckPhotos = 'All 3 truck photos are required';
      }
    } else if (role === 'shipper') {
      if (formData.cargoTypes.length === 0) newErrors.cargoTypes = 'Select at least one cargo type';

      if (!formData.nationalId) newErrors.nationalId = 'National ID is required';
      else if (!validateNationalId(formData.nationalId)) newErrors.nationalId = 'Enter a valid Kenyan National ID (7–8 digits, numbers only)';

      if (!formData.idDocument) newErrors.idDocument = 'ID document is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleTruckPhotoChange = (index, file) => {
    const newPhotos = [...formData.truckPhotos];
    newPhotos[index] = file;
    setFormData({ ...formData, truckPhotos: newPhotos });
    if (errors.truckPhotos) {
      setErrors({ ...errors, truckPhotos: '' });
    }
  };

  const handleCargoTypeChange = (type) => {
    const updated = formData.cargoTypes.includes(type)
      ? formData.cargoTypes.filter(t => t !== type)
      : [...formData.cargoTypes, type];
    setFormData({ ...formData, cargoTypes: updated });
    if (errors.cargoTypes) {
      setErrors({ ...errors, cargoTypes: '' });
    }
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;

    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('password', formData.password);
      formDataToSend.append('role', role);
      formDataToSend.append('profilePhoto', formData.profilePhoto);

      if (role === 'driver') {
        formDataToSend.append('truck_type', formData.truckType);
        formDataToSend.append('capacity_kg', formData.capacity * 1000);
        formDataToSend.append('primary_route', formData.primaryRoute);
        formData.truckPhotos.forEach((photo, idx) => {
          formDataToSend.append(`truck_photo_${idx + 1}`, photo);
        });
      } else {
        formDataToSend.append('business_name', formData.businessName);
        formDataToSend.append('cargo_types', JSON.stringify(formData.cargoTypes));
        formDataToSend.append('county', formData.county);
        formDataToSend.append('national_id', formData.nationalId);
        formDataToSend.append('id_document', formData.idDocument);
      }

      const response = await axiosInstance.post('/auth/register', formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmitted(true);
      setTimeout(() => {
        if (role === 'driver') {
          navigate('/driver/onboarding');
        } else {
          login(response.data.user, response.data.token);
          navigate('/shipper/dashboard');
        }
      }, 3000);
    } catch (err) {
      setErrors({ submit: err.response?.data?.error || 'Registration failed' });
    } finally {
      setLoading(false);
    }
  };

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary-light p-4">
        <div className="w-full max-w-3xl">
          <div className="flex justify-center mb-12">
            <HaulKELogo size={48} />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Choose your role</h2>
          <p className="text-gray-600 text-center mb-12">Get started with HaulKE in seconds</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Driver Card */}
            <button
              onClick={() => setRole('driver')}
              className="cursor-pointer border-2 border-gray-200 hover:border-primary rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg bg-white text-left"
            >
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80"
                alt="Truck driver"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Driver / Truck Owner</h3>
                <p className="text-sm text-gray-600">Own or operate a truck? Find cargo on your route and earn more per trip.</p>
              </div>
            </button>

            {/* Shipper Card */}
            <button
              onClick={() => setRole('shipper')}
              className="cursor-pointer border-2 border-gray-200 hover:border-accent rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg bg-white text-left"
            >
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80"
                alt="Cargo shipper"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Shipper / Trader</h3>
                <p className="text-sm text-gray-600">Ship cargo across Kenya? Connect with verified drivers and track in real-time.</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary-light p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
          <div className="text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {role === 'driver' ? 'Account Under Review' : 'Welcome to HaulKE!'}
          </h2>
          <p className="text-gray-600 mb-6">
            {role === 'driver'
              ? 'Your account is under review. The HaulKE team will verify your details within 24 hours. You will receive an email once approved.'
              : 'Welcome to HaulKE! Your account is active. You can now post cargo and track shipments.'}
          </p>
          <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-light p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-8">
          <HaulKELogo size={48} />
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          <div className={`flex-1 h-2 rounded ${step >= 1 ? 'bg-primary' : 'bg-gray-300'}`}></div>
          <div className={`flex-1 h-2 rounded ${step >= 2 ? 'bg-primary' : 'bg-gray-300'}`}></div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {step === 1 ? 'Personal Info' : role === 'driver' ? 'Truck Details' : 'Cargo & Location'}
        </h2>

        {errors.submit && (
          <div className="bg-red-50 text-red-700 p-3 rounded mb-4 text-sm">
            {errors.submit}
          </div>
        )}

        <div className="space-y-4">
          {step === 1 ? (
            <>
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+254 712 345 678"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {['weak', 'fair', 'strong', 'very strong'].map((level) => (
                        <div
                          key={level}
                          className={`flex-1 h-1 rounded ${
                            ['weak', 'fair', 'strong', 'very strong'].indexOf(getPasswordStrength(formData.password)) >= ['weak', 'fair', 'strong', 'very strong'].indexOf(level)
                              ? level === 'weak' ? 'bg-red-500' : level === 'fair' ? 'bg-yellow-500' : level === 'strong' ? 'bg-blue-500' : 'bg-green-500'
                              : 'bg-gray-200'
                          }`}
                        ></div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-600">Strength: {getPasswordStrength(formData.password)}</p>
                  </div>
                )}
                {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-gray-500"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-600 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Profile Photo */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Profile photo (selfie)</label>
                <input
                  type="file"
                  name="profilePhoto"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.profilePhoto && <p className="text-red-600 text-xs mt-1">{errors.profilePhoto}</p>}
              </div>

              {/* Business Name (Shipper only) */}
              {role === 'shipper' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Business name (optional)</label>
                  <input
                    type="text"
                    name="businessName"
                    placeholder="Your Business"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}

              {/* County (Shipper only) */}
              {role === 'shipper' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Primary county/location</label>
                  <select
                    name="county"
                    value={formData.county}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select county</option>
                    {KENYA_COUNTIES.map(county => (
                      <option key={county} value={county}>{county}</option>
                    ))}
                  </select>
                  {errors.county && <p className="text-red-600 text-xs mt-1">{errors.county}</p>}
                </div>
              )}
            </>
          ) : (
            <>
              {role === 'driver' ? (
                <>
                  {/* Truck Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Truck type</label>
                    <select
                      name="truckType"
                      value={formData.truckType}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="standard">Standard</option>
                      <option value="refrigerated">Refrigerated</option>
                    </select>
                  </div>

                  {/* Capacity */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Payload capacity (tonnes)</label>
                    <input
                      type="number"
                      name="capacity"
                      placeholder="5"
                      min="1"
                      max="100"
                      value={formData.capacity}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.capacity && <p className="text-red-600 text-xs mt-1">{errors.capacity}</p>}
                  </div>

                  {/* Primary Route */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Primary operating route</label>
                    <input
                      type="text"
                      name="primaryRoute"
                      placeholder="Nairobi → Mombasa"
                      value={formData.primaryRoute}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.primaryRoute && <p className="text-red-600 text-xs mt-1">{errors.primaryRoute}</p>}
                  </div>

                  {/* Truck Photos */}
                  {[0, 1, 2].map(idx => (
                    <div key={idx}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Truck photo {idx + 1} {idx === 0 ? '(plate visible)' : ''}
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleTruckPhotoChange(idx, e.target.files[0])}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  ))}
                  {errors.truckPhotos && <p className="text-red-600 text-xs mt-1">{errors.truckPhotos}</p>}
                </>
              ) : (
                <>
                  {/* Cargo Types */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Cargo type preference</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {CARGO_TYPES.map(type => (
                        <label key={type} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.cargoTypes.includes(type)}
                            onChange={() => handleCargoTypeChange(type)}
                            className="w-4 h-4 rounded border-gray-200"
                          />
                          <span className="text-sm text-gray-700">{type}</span>
                        </label>
                      ))}
                    </div>
                    {errors.cargoTypes && <p className="text-red-600 text-xs mt-1">{errors.cargoTypes}</p>}
                  </div>

                  {/* National ID */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">National ID number</label>
                    <input
                      type="text"
                      name="nationalId"
                      placeholder="12345678"
                      value={formData.nationalId}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.nationalId && <p className="text-red-600 text-xs mt-1">{errors.nationalId}</p>}
                  </div>

                  {/* ID Document */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">ID document</label>
                    <input
                      type="file"
                      name="idDocument"
                      accept="image/*,.pdf"
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.idDocument && <p className="text-red-600 text-xs mt-1">{errors.idDocument}</p>}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={step === 1 ? handleNext : handleSubmit}
            disabled={loading}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white transition-colors ${
              loading ? 'bg-gray-400' : 'bg-primary hover:bg-primary-dark'
            }`}
          >
            {loading ? 'Creating...' : step === 1 ? 'Next' : role === 'driver' ? 'Submit for Verification' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
};
