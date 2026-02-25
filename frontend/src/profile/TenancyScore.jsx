const TenancyScore = ({ scores = [], overallScore }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-gray-900">Tenancy Score</h3>
        <button className="text-sm text-pink-500 border border-pink-400 hover:bg-pink-50 px-4 py-1.5 rounded-full transition-colors">
          Send a request
        </button>
      </div>

      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-4xl font-bold text-gray-900">{overallScore ?? "—"}</span>
        <div className="text-sm text-gray-400">
          <p className="font-medium text-gray-600">Overall Tenancy Score</p>
          <p>Based on {scores.length} rating{scores.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {scores.length === 0 && (
          <p className="text-sm text-gray-400">No reviews yet.</p>
        )}
        {scores.map((entry, i) => (
          <div key={i} className="py-4">
            <p className="text-xs text-gray-400 mb-1">
              {new Date(entry.review_date).toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric",
              })}
            </p>
            <p className="text-sm text-gray-600">
              Verified by landlord for {entry.verified_by}
            </p>
            <p className="text-sm font-semibold text-gray-900 mt-1">
              Tenant's Score: {entry.score} {entry.rating_label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TenancyScore;