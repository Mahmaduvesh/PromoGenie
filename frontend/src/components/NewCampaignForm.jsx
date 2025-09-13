import { useState } from "react";
import Input from "./UI/Input";
import { Sparkles } from "lucide-react";

export default function NewCampaignForm({ onGenerate, onClose }) {
  const [productUrl, setProductUrl] = useState("");
  const [niche, setNiche] = useState("");
  const [tone, setTone] = useState("benefit-led");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!productUrl || !niche)
      return alert("Please add product URL and niche.");
    setLoading(true);
    setTimeout(() => {
      const newCamp = {
        id: Date.now().toString(),
        productUrl,
        niche,
        tone,
        headline: `How to promote ${niche} — ${productUrl.slice(0, 30)}`,
        createdAt: new Date().toLocaleString(),
      };
      onGenerate(newCamp);
      setLoading(false);
      setProductUrl("");
      setNiche("");
      onClose();
    }, 900);
  };

  return (
    <section className="rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      <div className="grid md:grid-cols-2">
        {/* Left Info Box */}
        <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
          <div className="flex items-center gap-3">
            <Sparkles size={28} className="text-yellow-300" />
            <h2 className="text-2xl font-bold">Generate Your Campaign</h2>
          </div>
          <p className="mt-4 text-indigo-100 text-sm leading-relaxed">
            Drop your product URL, pick a niche & tone —
            <br />
            and{" "}
            <span className="font-semibold text-yellow-300">
              PromoGenie
            </span>{" "}
            creates landing pages, emails, and posts in seconds 🚀
          </p>
          <img
            src="https://dummyimage.com/400x250/ffffff/000000&text=Preview"
            alt="Preview"
            className="mt-6 rounded-lg shadow-lg w-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="p-6 md:p-10 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center">
          <form
            onSubmit={submit}
            className="w-full space-y-6 bg-white/80 dark:bg-white rounded-xl p-6 shadow-md backdrop-blur-md border border-slate-200 dark:border-slate-700"
          >
            {/* Product URL */}
            <div>
              <label className="block mb-1 text-sm font-semibold text-slate-700 dark:text-black">
                Product URL
              </label>
              <Input
                value={productUrl}
                onChange={setProductUrl}
                placeholder="https://"
              />
            </div>

            {/* Niche */}
            <div>
              <label className="block mb-1 text-sm font-semibold text-slate-700 dark:text-black">
                Niche (eg: keto, crypto, productivity)
              </label>
              <Input value={niche} onChange={setNiche} placeholder="keto" />
            </div>

            {/* Tone */}
            <div>
              <label className="block mb-1 text-sm font-semibold text-slate-700 dark:text-black">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full rounded-md border border-slate-300 dark:border-slate-600 px-3 py-2.5 text-sm shadow-sm bg-white dark:bg-black text-black dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="benefit-led">Benefit-led</option>
                <option value="story-led">Story-led</option>
                <option value="direct">Direct / Urgency</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 px-5 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                disabled={loading}
              >
                {loading ? "Generating…" : "🚀 Generate Campaign"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-500 hover:bg-slate-400 dark:hover:bg-slate-800 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
