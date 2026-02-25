import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import ProfileCard from "./profile/ProfileCard";
import AnalyticsCard from "./profile/AnalyticsCard";
import PropertyPreferences from "./profile/PropertyPreferences";
import TenancyScore from "./profile/TenancyScore";
import RentalHistory from "./profile/RentalHistory";
import { getTenantProfile } from "./apis/tenant";
import Navbar from "./Navbar"

const TENANT_ID = 1;

const Index = () => {
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTenantProfile(TENANT_ID).then(resp => {
       console.log(resp.data)
       setTenant(resp.data)
    })
    .catch(() => setError("Failed to load tenant profile."))
    .finally(() => setLoading(false));
  }, []);

  console.log(tenant)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">
        Loading profile...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
     < Navbar/>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">View and Edit Profile</h1>
        <button className="flex items-center gap-1 text-sm text-pink-500 hover:underline mb-6">
          <ArrowLeft size={14} />
          Exit edit mode
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
          <div className="space-y-5">
            <ProfileCard tenant={tenant} />
            <AnalyticsCard />
          </div>
          <div className="space-y-5">
            <PropertyPreferences />
            <TenancyScore
              scores={tenant?.TenancyScores ?? []}
              overallScore={tenant?.overall_tenancy_score}
            />
            <RentalHistory rentals={tenant?.RentalHistories ?? []} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;