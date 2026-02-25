import { Home, Building2, MapPin, BedDouble, Wallet, Smile, Pencil } from "lucide-react";

const PreferenceItem = ({ icon, label, items }) => (
  <div className="flex gap-3">
    <div className="text-gray-400 mt-0.5 shrink-0">{icon}</div>
    <div>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <ul className="text-sm text-gray-700 space-y-0.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const PropertyPreferences = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex justify-end gap-2 mb-4">
        <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400">
          <Smile size={16} />
        </button>
        <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400">
          <Pencil size={16} />
        </button>
      </div>
      <div className="space-y-5">
        <PreferenceItem
          icon={<Home size={17} />}
          label="I am looking for"
          items={["Entire place to rent", "Share (Rent a room)"]}
        />
        <PreferenceItem
          icon={<Building2 size={17} />}
          label="Property Type"
          items={["Apartment", "Holiday Home"]}
        />
        <PreferenceItem
          icon={<MapPin size={17} />}
          label="Location Preference"
          items={["Horsey and Jockey, Tipperary", "Athlone Road, Roscommon", "Castletown Geoghegan, Westmeath"]}
        />
        <PreferenceItem
          icon={<BedDouble size={17} />}
          label="No. of Bedrooms"
          items={["Studio", "1 Bedroom", "4 Bedroom"]}
        />
        <div className="flex gap-3">
          <div className="text-gray-400 mt-0.5 shrink-0">
            <Wallet size={17} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Maximum Budget</p>
            <p className="text-sm font-semibold text-gray-700">€5,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPreferences;