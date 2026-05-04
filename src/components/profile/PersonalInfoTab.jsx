export default function PersonalInfoTab({
  profileData,
  user,
  hasPendingRequest,
  onRequestChange,
}) {
  const maskNationalId = (id) => {
    if (!id) return 'Not provided';
    const lastThree = id.slice(-3);
    return `****${lastThree}`;
  };

  const ProfileField = ({ label, value, fieldName, isMasked = false }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-100">
      <div className="flex-1">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
        <p className="text-sm font-medium text-gray-900">{isMasked ? maskNationalId(value) : value || 'Not provided'}</p>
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
      <ProfileField
        label="Full Name"
        value={profileData.fullName}
        fieldName="fullName"
      />
      <ProfileField
        label="Email Address"
        value={profileData.email}
        fieldName="email"
      />
      <ProfileField
        label="Phone Number"
        value={profileData.phone}
        fieldName="phone"
      />

      {user.role === 'shipper' && (
        <>
          <ProfileField
            label="Business Name"
            value={profileData.businessName}
            fieldName="businessName"
          />
          <ProfileField
            label="Primary County/Location"
            value={profileData.county}
            fieldName="county"
          />
        </>
      )}

      {user.role === 'driver' && (
        <ProfileField
          label="Primary Operating Route"
          value={profileData.primaryRoute}
          fieldName="primaryRoute"
        />
      )}

      <ProfileField
        label="National ID Number"
        value={profileData.nationalId}
        fieldName="nationalId"
        isMasked={true}
      />
    </div>
  );
}
