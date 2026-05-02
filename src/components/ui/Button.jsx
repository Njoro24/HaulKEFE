const variants = {
  primary: 'bg-primary hover:bg-primary-dark text-white',
  outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary-light',
  accent: 'bg-accent hover:bg-amber-500 text-white',
  ghost: 'bg-transparent text-muted hover:bg-surface',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};

export const Button = ({ variant = 'primary', children, className = '', ...props }) => (
  <button
    className={`font-body font-semibold text-[15px] px-6 py-3 rounded-btn transition-all duration-150 cursor-pointer ${variants[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);
