export default function CampaignCard({ campaign, onView }) {
  return (
    <div className="border rounded-xl p-4 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs text-slate-400">{campaign.createdAt}</div>
          <h3 className="font-semibold mt-1 break-words">
            {campaign.headline}
          </h3>
          <div className="text-sm text-slate-500 mt-2">
            Niche: <span className="font-medium">{campaign.niche}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onView(campaign)}
            className="px-3 py-1.5 border rounded-md text-sm"
          >
            View
          </button>
          <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-md text-sm">
            Export
          </button>
        </div>
      </div>
    </div>
  );
}
