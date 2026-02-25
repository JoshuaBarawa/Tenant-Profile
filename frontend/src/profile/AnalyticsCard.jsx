import { Eye, ChevronDown, HelpCircle } from "lucide-react";

const AnalyticsCard = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-base font-bold text-gray-900">Analytics</h3>
        <div className="flex items-center gap-1 text-sm text-gray-400 cursor-pointer hover:text-gray-600">
          <span>All time</span>
          <ChevronDown size={14} />
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
        <Eye size={12} />
        <span>Only visible to you</span>
      </div>
      <div className="border-t pt-4 space-y-3 text-sm text-gray-700">
        {[
          "Profile appearance",
          "Tenancy resumes submitted to ads",
          "Tenancy resumes downloaded",
        ].map((label) => (
          <div key={label} className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">0</span>
            <span className="text-gray-500">{label}</span>
            <HelpCircle size={12} className="text-gray-300" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsCard;