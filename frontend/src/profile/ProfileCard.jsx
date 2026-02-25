import { Mail, Phone, Link, Download, Share2 } from "lucide-react";

const ProfileCard = ({ tenant }) => {
  if (!tenant) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex flex-col items-start">
        <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden mb-4">
          {tenant.photo_url ? (
            <img src={tenant.photo_url} alt={tenant.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-3xl">🧑</div>
          )}
        </div>
        <h2 className="text-xl font-bold text-gray-900">{tenant.name}</h2>
        <div className="mt-3 space-y-2 text-sm text-gray-500 w-full">
          <div className="flex items-center gap-2">
            <Mail size={14} />
            <span>{tenant.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>{tenant.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link size={14} />
            <span>tenantin/in/{tenant.name?.toLowerCase().replace(" ", "-")}</span>
          </div>
        </div>

        <button className="w-full mt-5 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          <Download size={15} />
          Download as PDF
        </button>
        <button className="w-full mt-2 flex items-center justify-center gap-2 border border-pink-500 text-pink-500 hover:bg-pink-50 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          <Share2 size={15} />
          Share profile
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;