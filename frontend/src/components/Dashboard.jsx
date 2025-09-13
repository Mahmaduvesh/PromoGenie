import { useState } from "react";
import {
  Trash2,
  ExternalLink,
  BarChart3,
  Clock,
  Folder,
  Plus,
} from "lucide-react";

export default function Dashboard({ onNewCampaign }) {
  const [campaigns, setCampaigns] = useState([
    {
      id: "1",
      productUrl: "https://example.com/keto",
      niche: "Keto Diet",
      tone: "Benefit-led",
      headline: "How to promote Keto Diet — https://example.com/ket...",
      createdAt: "2025-09-04 15:20",
    },
    {
      id: "2",
      productUrl: "https://example.com/crypto",
      niche: "Crypto",
      tone: "Story-led",
      headline: "How to promote Crypto — https://example.com/cryp...",
      createdAt: "2025-09-04 15:25",
    },
  ]);

  const deleteCampaign = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  const totalCampaigns = campaigns.length;
  const activeNiches = [...new Set(campaigns.map((c) => c.niche))].length;
  const lastCreated = campaigns[0]?.createdAt || "—";

  return (
    <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Header with CTA */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-extrabold text-indigo-700 dark:text-indigo-400">
              Campaign Dashboard
            </h2>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
              Track, manage, and optimize all your affiliate campaigns from a
              single workspace.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button
              onClick={onNewCampaign}
              className="flex items-center gap-2 px-5 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition"
            >
              <Plus size={18} /> New Campaign
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition">
            <BarChart3 className="text-indigo-600 dark:text-indigo-400" />
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {totalCampaigns}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Total Campaigns
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition">
            <Folder className="text-indigo-600 dark:text-indigo-400" />
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {activeNiches}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Active Niches
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition">
            <Clock className="text-indigo-600 dark:text-indigo-400" />
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {lastCreated}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Last Created
              </div>
            </div>
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-xl shadow border border-slate-200 dark:border-slate-800">
          <table className="w-full hidden md:table text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <th className="text-left py-3 px-4">Headline</th>
                <th className="text-left py-3 px-4">Niche</th>
                <th className="text-left py-3 px-4">Tone</th>
                <th className="text-left py-3 px-4">Created</th>
                <th className="text-right py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((camp) => (
                <tr
                  key={camp.id}
                  className="border-t border-slate-200 dark:border-slate-700"
                >
                  <td className="py-3 px-4 text-slate-800 dark:text-slate-100 font-medium">
                    {camp.headline}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {camp.niche}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {camp.tone}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                    {camp.createdAt}
                  </td>
                  <td className="py-3 px-4 flex justify-end gap-2">
                    <a
                      href={camp.productUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 rounded-md border text-indigo-600 border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition"
                    >
                      <ExternalLink size={14} /> View
                    </a>
                    <button
                      onClick={() => deleteCampaign(camp.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-md border text-red-600 border-red-600 hover:bg-red-50 dark:hover:bg-red-900 transition"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile View */}
          <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
            {campaigns.map((camp) => (
              <div key={camp.id} className="p-4 space-y-2">
                <div className="font-semibold text-slate-800 dark:text-slate-100">
                  {camp.headline}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Niche: {camp.niche}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Tone: {camp.tone}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {camp.createdAt}
                </div>
                <div className="flex gap-2 pt-2">
                  <a
                    href={camp.productUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md border text-indigo-600 border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition text-sm"
                  >
                    <ExternalLink size={14} /> View
                  </a>
                  <button
                    onClick={() => deleteCampaign(camp.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md border text-red-600 border-red-600 hover:bg-red-50 dark:hover:bg-red-900 transition text-sm"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
