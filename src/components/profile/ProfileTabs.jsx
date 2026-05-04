import { useState } from 'react';
import PersonalInfoTab from './PersonalInfoTab';
import DriverTruckDetailsTab from './DriverTruckDetailsTab';
import ShipperCargoPreferencesTab from './ShipperCargoPreferencesTab';
import SecurityTab from './SecurityTab';
import ChangeRequestsTab from './ChangeRequestsTab';

export default function ProfileTabs({
  profileData,
  user,
  changeRequests,
  hasPendingRequest,
  onRequestChange,
}) {
  const [activeTab, setActiveTab] = useState('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    {
      id: user.role === 'driver' ? 'truck' : 'cargo',
      label: user.role === 'driver' ? 'Truck Details' : 'Cargo Preferences',
      icon: user.role === 'driver' ? '🚛' : '📦',
    },
    { id: 'security', label: 'Security', icon: '🔒' },
    {
      id: 'requests',
      label: 'Change Requests',
      icon: '📝',
      badge: changeRequests.filter((r) => r.status === 'pending').length,
    },
  ];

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
      {/* Tab Navigation */}
      <div
        style={{
          borderBottom: '1px solid #f3f4f6',
          overflowX: 'auto',
          background: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', minWidth: 'max-content' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '14px 20px',
                fontSize: '13px',
                fontWeight: activeTab === tab.id ? '600' : '500',
                color: activeTab === tab.id ? '#1a6b3c' : '#6b7280',
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid #1a6b3c' : '2px solid transparent',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) e.currentTarget.style.color = '#374151';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) e.currentTarget.style.color = '#6b7280';
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
              {tab.badge > 0 && (
                <span
                  style={{
                    background: '#ef4444',
                    color: '#fff',
                    borderRadius: '10px',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '1px 6px',
                    minWidth: '18px',
                    textAlign: 'center',
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div style={{ padding: '28px 28px' }}>
        {activeTab === 'personal' && (
          <PersonalInfoTab
            profileData={profileData}
            user={user}
            hasPendingRequest={hasPendingRequest}
            onRequestChange={onRequestChange}
          />
        )}

        {activeTab === 'truck' && user.role === 'driver' && (
          <DriverTruckDetailsTab
            profileData={profileData}
            hasPendingRequest={hasPendingRequest}
            onRequestChange={onRequestChange}
          />
        )}

        {activeTab === 'cargo' && user.role === 'shipper' && (
          <ShipperCargoPreferencesTab
            profileData={profileData}
            hasPendingRequest={hasPendingRequest}
            onRequestChange={onRequestChange}
          />
        )}

        {activeTab === 'security' && <SecurityTab profileData={profileData} />}

        {activeTab === 'requests' && <ChangeRequestsTab changeRequests={changeRequests} />}
      </div>
    </div>
  );
}
