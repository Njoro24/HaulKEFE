import { Truck } from 'lucide-react';

export default function HaulKELogo({ size = 40 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="bg-primary rounded-lg flex items-center justify-center shrink-0 hover:bg-primary-dark transition-colors"
    >
      <Truck
        style={{ width: size * 0.625, height: size * 0.625 }}
        className="text-white"
      />
    </div>
  );
}
