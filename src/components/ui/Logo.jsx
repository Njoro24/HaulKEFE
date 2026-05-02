export const Logo = ({ size = 'md' }) => {
  const sizes = { sm: 'h-6', md: 'h-8', lg: 'h-10' };
  return (
    <div className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 64 32"
        className={`${sizes[size]} w-auto fill-primary`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Truck body */}
        <rect x="2" y="10" width="38" height="16" rx="2" fill="#1A7A4A" />
        {/* Cab */}
        <rect x="40" y="14" width="20" height="12" rx="2" fill="#1A7A4A" />
        {/* Windshield */}
        <rect x="42" y="16" width="10" height="6" rx="1" fill="#E8F5EE" />
        {/* Wheels */}
        <circle cx="12" cy="27" r="4" fill="#0D1F17" />
        <circle cx="12" cy="27" r="1.8" fill="#E8F5EE" />
        <circle cx="32" cy="27" r="4" fill="#0D1F17" />
        <circle cx="32" cy="27" r="1.8" fill="#E8F5EE" />
        <circle cx="52" cy="27" r="4" fill="#0D1F17" />
        <circle cx="52" cy="27" r="1.8" fill="#E8F5EE" />
        {/* Cargo door lines */}
        <line x1="14" y1="10" x2="14" y2="26" stroke="#0D5C36" strokeWidth="1" />
        <line x1="26" y1="10" x2="26" y2="26" stroke="#0D5C36" strokeWidth="1" />
      </svg>
      <span className="font-heading font-bold text-xl text-gray-900">
        Haul<span className="text-primary">KE</span><span className="text-accent">.</span>
      </span>
    </div>
  );
};
