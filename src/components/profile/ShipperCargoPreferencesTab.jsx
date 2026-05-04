export default function ShipperCargoPreferencesTab({
  profileData,
  hasPendingRequest,
  onRequestChange,
}) {
  const ProfileField = ({ label, value, fieldName }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-100">
      <div className="flex-1">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
        <p className="text-sm font-medium text-gray-900">{value || 'Not provided'}</p>
        {hasPendingRequest(fieldName) && (
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full mt-1 inline-block">
            Change pending approval
          </span>
        )}
      </div>
      <button
        onClick={() => onRequestChange(fieldName, value)}
        className="text-xs text-primary-haulke border border-primary-haulke px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ml-4"
        disabled={hasPendingRequest(fieldName)}
      >
        Request Change
      </button>
    </div>
  );

  return (
    <div className="space-y-0">
      {/* Cargo Type Preferences */}
      <div className="py-4 border-b border-gray-100">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Cargo Type Preferences</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {profileData.cargoTypePreferences && profileData.cargoTypePreferences.length > 0 ? (
            profileData.cargoTypePreferences.map((type, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-primary-haulke text-white text-xs font-medium rounded-full"
              >
                {type === 'cold' ? 'Cold Chain' : 'Standard'}
              </span>
            ))
          ) : (
            <span className="text-sm text-gray-500">Not specified</span>
          )}
        </div>
        {hasPendingRequest('cargoTypePreferences') && (
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full inline-block mb-3">
            Change pending approval
          </span>
        )}
        <button
          onClick={() => onRequestChange('cargoTypePreferences', profileData.cargoTypePreferences)}
          className="text-xs text-primary-haulke border border-primary-haulke px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={hasPendingRequest('cargoTypePreferences')}
        >
          Request Change
        </button>
      </div>

      <ProfileField
        label="Primary County/Location"
        value={profileData.county}
        fieldName="county"
      />
    </div>
  );
}
