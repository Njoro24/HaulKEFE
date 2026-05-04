import { useState } from 'react';

export default function ProfileSidebar({ profileData, user, onRequestChange }) {
  const [photoHover, setPhotoHover] = useState(false);
  const [imgError, setImgError] = useState(false);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = () => {
    if (user.role === 'driver') {
      switch (profileData.verificationStatus) {
        case 'verified': return { bg: '#dcfce7', text: '#15803d', dot: '#22c55e' };
        case 'rejected': return { bg: '#fee2e2', text: '#dc2626', dot: '#ef4444' };
        default: return { bg: '#fef3c7', text: '#d97706', dot: '#f59e0b' };
      }
    }
    return { bg: '#dcfce7', text: '#15803d', dot: '#22c55e' };
  };

  const getStatusText = () => {
    if (user.role === 'driver') {
      switch (profileData.verificationStatus) {
        case 'verified': return 'Verified';
        case 'rejected': return 'Rejected';
        default: return 'Pending Verification';
      }
    }
    return 'Active';
  };

  const statusColors = getStatusColor();
  const hasPhoto = profileData.profilePhoto && !imgError;

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '16px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      }}
    >
      {/* Top green band */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a6b3c 0%, #25a05e 100%)',
          height: '80px',
          position: 'relative',
        }}
      />

      {/* Avatar area */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '-48px', padding: '0 24px 24px' }}>
        <div
          style={{ position: 'relative', marginBottom: '12px', cursor: 'pointer' }}
          onMouseEnter={() => setPhotoHover(true)}
          onMouseLeave={() => setPhotoHover(false)}
          onClick={() => onRequestChange('profilePhoto', profileData.profilePhoto)}
        >
          {/* Avatar circle */}
          <div
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '50%',
              border: '4px solid #fff',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              background: hasPhoto ? 'transparent' : 'linear-gradient(135deg, #1a6b3c, #25a05e)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {hasPhoto ? (
              <img
                src={profileData.profilePhoto}
                alt={profileData.fullName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <span style={{ color: '#fff', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>
                {getInitials(profileData.fullName)}
              </span>
            )}

            {/* Hover overlay */}
            {photoHover && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', marginBottom: '2px' }}>📷</div>
                  <span style={{ color: '#fff', fontSize: '10px', fontWeight: '600' }}>Change</span>
                </div>
              </div>
            )}
          </div>

          {/* Status dot */}
          <div
            style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: statusColors.dot,
              border: '3px solid #fff',
            }}
          />
        </div>

        {/* Name */}
        <h2 style={{ margin: '0 0 4px', fontSize: '20px', fontWeight: '700', color: '#111827', textAlign: 'center', lineHeight: 1.2 }}>
          {profileData.fullName}
        </h2>

        {/* Role + Status badges */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span
            style={{
              padding: '3px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
              background: user.role === 'driver' ? '#dbeafe' : '#fef3c7',
              color: user.role === 'driver' ? '#1d4ed8' : '#92400e',
            }}
          >
            {user.role === 'driver' ? '🚛 Driver' : '📦 Shipper'}
          </span>
          <span
            style={{
              padding: '3px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
              background: statusColors.bg,
              color: statusColors.text,
            }}
          >
            {getStatusText()}
          </span>
        </div>

        {/* Change photo button */}
        <button
          onClick={() => onRequestChange('profilePhoto', profileData.profilePhoto)}
          style={{
            fontSize: '12px',
            color: '#1a6b3c',
            border: '1.5px solid #1a6b3c',
            background: 'transparent',
            padding: '6px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
            transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#f0fdf4';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
          }}
        >
          Request Photo Change
        </button>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: '#f3f4f6', margin: '0 24px' }} />

      {/* Stats section */}
      <div style={{ padding: '20px 24px 24px' }}>
        <StatRow label="Member Since" value={formatDate(profileData.createdAt)} icon="📅" />

        {user.role === 'driver' && (
          <>
            <StatRow label="Total Trips" value={profileData.totalTrips || 0} icon="🛣️" accent />
            <StatRow
              label="Rating"
              value={profileData.ratingAvg ? `${profileData.ratingAvg.toFixed(1)} ⭐` : 'No ratings yet'}
              icon="⭐"
              accent
            />
          </>
        )}

        {user.role === 'shipper' && (
          <>
            <StatRow label="Total Shipments" value={profileData.totalShipments || 0} icon="📦" accent />
            <StatRow
              label="Rating"
              value={profileData.ratingAvg ? `${profileData.ratingAvg.toFixed(1)} ⭐` : 'No ratings yet'}
              icon="⭐"
              accent
            />
          </>
        )}
      </div>
    </div>
  );
}

function StatRow({ label, value, icon, accent }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 0',
        borderBottom: '1px solid #f9fafb',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px' }}>{icon}</span>
        <span
          style={{
            fontSize: '12px',
            color: '#6b7280',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </span>
      </div>
      <span
        style={{
          fontSize: '14px',
          fontWeight: '600',
          color: accent ? '#1a6b3c' : '#111827',
        }}
      >
        {value}
      </span>
    </div>
  );
}
