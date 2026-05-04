export default function DriverTruckDetailsTab({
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

  const getTruckTypeLabel = (type) => {
    return type === 'standard' ? 'Standard' : 'Refrigerated';
  };

  return (
    <div className="space-y-0">
      <ProfileField
        label="Truck Type"
        value={getTruckTypeLabel(profileData.truckType)}
        fieldName="truckType"
      />
      <ProfileField
        label="Payload Capacity"
        value={`${profileData.capacityKg || 0} kg`}
        fieldName="capacityKg"
      />
      <ProfileField
        label="Primary Operating Route"
        value={profileData.primaryRoute}
        fieldName="primaryRoute"
      />

      {/* Truck Photos */}
      <div className="py-4 border-b border-gray-100">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Truck Photos</p>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {profileData.truckPhotos && profileData.truckPhotos.length > 0 ? (
            profileData.truckPhotos.slice(0, 3).map((photo, idx) => (
              <div key={idx} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={photo}
                  alt={`Truck photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">No truck photos uploaded</p>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onRequestChange('truckPhotos', profileData.truckPhotos)}
            className="text-xs text-primary-haulke border border-primary-haulke px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={hasPendingRequest('truckPhotos')}
          >
            Request Update
          </button>
          {hasPendingRequest('truckPhotos') && (
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1.5 rounded-lg">
              Change pending approval
            </span>
          )}
        </div>
      </div>

      {/* Plate Number (read-only, no change request) */}
      <div className="py-4">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Plate Number</p>
        <p className="text-sm font-medium text-gray-900">{profileData.plateNumber || 'Not provided'}</p>
        <p className="text-xs text-gray-500 mt-1">Cannot be changed after registration</p>
      </div>
    </div>
  );
}
