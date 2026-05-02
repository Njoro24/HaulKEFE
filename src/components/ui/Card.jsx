export const Card = ({ children, className = '', coldChain, standard }) => (
  <div
    className={`
      bg-white border border-gray-200 rounded-card shadow-card
      hover:shadow-card-hover hover:border-gray-300
      transition-all duration-200 p-6
      ${coldChain ? 'border-t-4 border-t-primary' : ''}
      ${standard ? 'border-t-4 border-t-accent' : ''}
      ${className}
    `}
  >
    {children}
  </div>
);
