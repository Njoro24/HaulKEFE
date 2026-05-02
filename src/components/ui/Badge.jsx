const badgeStyles = {
  open: 'bg-primary-light text-primary-dark',
  matched: 'bg-blue-50 text-blue-700',
  in_transit: 'bg-accent-light text-amber-800',
  delivered: 'bg-green-50 text-green-800',
  cancelled: 'bg-red-50 text-red-800',
  cold: 'bg-primary-light text-primary-dark',
  standard: 'bg-accent-light text-amber-800',
};

export const Badge = ({ status, children }) => (
  <span className={`text-xs font-semibold px-3 py-1 rounded-badge ${badgeStyles[status]}`}>
    {children}
  </span>
);
