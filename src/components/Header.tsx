import { Heart } from 'lucide-react';

export function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-6 shadow-lg">
      <div className="max-w-6xl mx-auto">

        {/* Title Row */}
        <div className="flex items-center gap-3 mb-2">
          <Heart className="w-7 h-7" />
          <h1 className="text-3xl font-bold tracking-tight">
            AI-Powered Hospital Surge Intelligence
          </h1>
        </div>

        {/* Feature Chips (replaces long subtitle) */}
        <div className="flex flex-wrap gap-2 text-sm mt-2">
          <span className="bg-blue-500/30 px-3 py-1 rounded-full">
            72h Forecast
          </span>
          <span className="bg-blue-500/30 px-3 py-1 rounded-full">
            Environmental Signals
          </span>
          <span className="bg-blue-500/30 px-3 py-1 rounded-full">
            Staffing Recommendations
          </span>
        </div>

        <p className="text-xs text-blue-200 mt-2">
  For hospital administrators to anticipate patient inflow and optimize staffing decisions
</p>

        {/* Divider */}
        <div className="h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mt-4 rounded-full"></div>
      </div>
    </div>
  );
}