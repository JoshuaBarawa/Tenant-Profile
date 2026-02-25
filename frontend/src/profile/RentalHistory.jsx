import { Pencil } from "lucide-react";

const countryFlag = (country = "") => {
  const map = {
    germany: "germany",
    ireland: "ireland",
    "united arab emirates": "UAE",
    "united kingdom": "england",
    france: "🇫france",
    usa: "🇺usa",
    "united states": "🇺usa",
  };
  return map[country.toLowerCase()] ?? "🏳️";
};

const getDuration = (start, end) => {
  const from = new Date(start);
  const to = end ? new Date(end) : new Date();
  const months =
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  return months <= 1 ? "1 month" : `${months} months`;
};

const formatPeriod = (start, end) => {
  const fmt = (d) =>
    new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return end ? `${fmt(start)} – ${fmt(end)}` : fmt(start);
};

const RentalHistory = ({ rentals = [] }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-bold text-gray-900">Rental history</h3>
        <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700">
          <Pencil size={13} />
          Edit
        </button>
      </div>

      <div className="space-y-0">
        {rentals.length === 0 && (
          <p className="text-sm text-gray-400">No rental history found.</p>
        )}
        {rentals.map((entry, i) => (
          <div key={entry.id} className="flex gap-4">
          
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs text-gray-500 font-semibold shrink-0">
                {i + 1}
              </div>
              {i < rentals.length - 1 && (
                <div className="w-px flex-1 bg-gray-200 mt-1 mb-1" />
              )}
            </div>

            <div className="pb-6">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-sm text-gray-900">
                  {formatPeriod(entry.lease_start, entry.lease_end)}
                </p>
                {entry.status === "active" && (
                  <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-600 font-medium">
                    Present
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-700 mt-1">{entry.property_address}</p>
              <p className="text-sm text-gray-400 mt-1">
                {countryFlag(entry.country)} {entry.country}
              </p>
              <p className="text-sm text-gray-400">
                {getDuration(entry.lease_start, entry.lease_end)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RentalHistory;