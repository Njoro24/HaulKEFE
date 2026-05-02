export const Input = ({ label, error, ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
        {label}
      </label>
    )}
    <input
      className={`
        w-full border rounded-btn px-4 py-2.5 text-[15px] font-body text-gray-900 bg-white
        focus:outline-none focus:border-primary focus:shadow-focus-green
        transition-all duration-150
        ${error ? 'border-red-500 focus:shadow-focus-red' : 'border-gray-200'}
      `}
      {...props}
    />
    {error && <p className="text-xs text-red-600">{error}</p>}
  </div>
);
