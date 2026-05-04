import { useState } from 'react';

export default function ChangeRequestModal({
  field,
  currentValue,
  onClose,
  onSubmit,
  profileData,
  user,
}) {
  const [newValue, setNewValue] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const formatFieldName = (fieldName) => {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newValue.trim()) {
      alert('Please enter a new value');
      return;
    }
    setLoading(true);
    try {
      await onSubmit(newValue, reason);
    } finally {
      setLoading(false);
    }
  };

  const renderInputField = () => {
    switch (field) {
      case 'fullName':
      case 'email':
      case 'phone':
      case 'businessName':
      case 'county':
      case 'primaryRoute':
      case 'nationalId':
        return (
          <input
            type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder={`Enter new ${formatFieldName(field).toLowerCase()}`}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke"
          />
        );

      case 'truckType':
        return (
          <select
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke"
          >
            <option value="">Select truck type</option>
            <option value="standard">Standard</option>
            <option value="refrigerated">Refrigerated</option>
          </select>
        );

      case 'capacityKg':
        return (
          <input
            type="number"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Enter capacity in kg"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke"
          />
        );

      case 'cargoTypePreferences':
        return (
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={newValue.includes('standard')}
                onChange={(e) => {
                  if (e.target.checked) {
                    setNewValue([...(Array.isArray(newValue) ? newValue : []), 'standard']);
                  } else {
                    setNewValue((Array.isArray(newValue) ? newValue : []).filter(v => v !== 'standard'));
                  }
                }}
                className="mr-2"
              />
              <span className="text-sm">Standard Cargo</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={newValue.includes('cold')}
                onChange={(e) => {
                  if (e.target.checked) {
                    setNewValue([...(Array.isArray(newValue) ? newValue : []), 'cold']);
                  } else {
                    setNewValue((Array.isArray(newValue) ? newValue : []).filter(v => v !== 'cold'));
                  }
                }}
                className="mr-2"
              />
              <span className="text-sm">Cold Chain</span>
            </label>
          </div>
        );

      case 'profilePhoto':
      case 'truckPhotos':
        return (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              type="file"
              multiple={field === 'truckPhotos'}
              accept="image/*"
              onChange={(e) => setNewValue(e.target.files)}
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input" className="cursor-pointer">
              <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
            </label>
            {newValue && (
              <p className="text-sm text-green-600 mt-2">
                {newValue.length} file(s) selected
              </p>
            )}
          </div>
        );

      default:
        return (
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Enter new value"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke"
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-heading font-bold text-gray-900">
            Requesting change to: {formatFieldName(field)}
          </h2>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Current Value */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
              Current Value
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600">
              {currentValue ? String(currentValue).substring(0, 100) : 'Not provided'}
            </div>
          </div>

          {/* New Value */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
              New Value
            </label>
            {renderInputField()}
          </div>

          {/* Reason */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
              Reason for Change (Optional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explain why you're requesting this change..."
              rows="3"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-haulke resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-haulke text-white rounded-lg hover:bg-opacity-90 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
