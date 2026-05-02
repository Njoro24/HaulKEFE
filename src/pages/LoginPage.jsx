import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import HaulKELogo from '../components/HaulKELogo';
import axiosInstance from '../api/axios';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axiosInstance.post('/auth/login', { email, password });
      login(response.data.user, response.data.token);
      navigate(response.data.user.role === 'driver' ? '/driver/dashboard' : '/shipper/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-light">
      <div className="bg-white p-8 rounded-card-lg shadow-card w-full max-w-md">
        <div className="flex justify-center mb-8">
          <HaulKELogo size={48} />
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-btn mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your@email.com"
            autoComplete="off"
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full border border-gray-200 rounded-btn px-4 py-2.5 text-[15px] font-body text-gray-900 bg-white focus:outline-none focus:border-primary focus:shadow-focus-green transition-all duration-150"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-muted hover:text-gray-900"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            variant="primary"
            className="w-full"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <p className="text-center mt-6 text-sm text-muted">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-semibold hover:text-primary-dark transition-colors">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
