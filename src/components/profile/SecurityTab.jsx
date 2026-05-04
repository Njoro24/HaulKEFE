import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

export default function SecurityTab({ profileData }) {
  const { token } = useContext(AuthContext);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    const isLongEnough = password.length >= 8;

    const strength = [hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar, isLongEnough].filter(Boolean).length;

    if (strength <= 2) return { valid: false, strength: 'Weak' };
    if (strength === 3) return { valid: false, strength: 'Fair' };
    if (strength === 4) return { valid: true, strength: 'Strong' };
    return { valid: true, strength: 'Very Strong' };
  };

  const handleNewPasswordChange = (e) => {
    const password = e.target.value;
    setNewPassword(password);
    if (password) {
      const validation = validatePassword(password);
      setPasswordStrength(validation.strength);
    } else {
      setPasswordStrength('');
    }
  };

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case 'Weak':
        return 'bg-red-500';
      case 'Fair':
        return 'bg-amber-500';
      case 'Strong':
        return 'bg-green-500';
      case 'Very Strong':
        return 'bg-green-600';
      default:
        return 'bg-gray-300';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    const validation = validatePassword(newPassword);
    if (!validation.valid) {
      setError(`Password is too weak. Strength: ${validation.strength}`);
      return;
    }

    if (currentPassword === newPassword) {
      setError('New password must be different from current password');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/profile/password', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to update password');
      }

      setSuccess('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordStrength('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const PasswordInput = ({ label, value, onChange, show, onToggle, placeholder }) => (
    <div className="mb-4">
      <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          {show ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md">
      <h3 className="text-lg font-heading font-bold text-gray-900 mb-6">Change Password</h3>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <PasswordInput
          label="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          show={showCurrentPassword}
          onToggle={() => setShowCurrentPassword(!showCurrentPassword)}
          placeholder="Enter current password"
        />

        <PasswordInput
          label="New Password"
          value={newPassword}
          onChange={handleNewPasswordChange}
          show={showNewPassword}
          onToggle={() => setShowNewPassword(!showNewPassword)}
          placeholder="Enter new password"
        />

        {newPassword && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Password Strength</span>
              <span className={`text-xs font-medium ${
                passwordStrength === 'Weak' ? 'text-red-600' :
                passwordStrength === 'Fair' ? 'text-amber-600' :
                passwordStrength === 'Strong' ? 'text-green-600' :
                'text-green-700'
              }`}>
                {passwordStrength}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${getStrengthColor()}`}
                style={{
                  width: passwordStrength === 'Weak' ? '25%' :
                         passwordStrength === 'Fair' ? '50%' :
                         passwordStrength === 'Strong' ? '75%' :
                         '100%'
                }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Must contain: 8+ characters, uppercase, lowercase, number, special character
            </p>
          </div>
        )}

        <PasswordInput
          label="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          show={showConfirmPassword}
          onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
          placeholder="Confirm new password"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-haulke text-white font-medium py-3 rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-xs text-blue-700">
          <strong>Note:</strong> Password changes do not require admin approval and take effect immediately.
        </p>
      </div>
    </div>
  );
}
