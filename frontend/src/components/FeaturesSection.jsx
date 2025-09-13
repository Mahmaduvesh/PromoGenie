import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-20 px-6 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden"
    >
      {/* Decorative particles / gradient blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
          What PromoGenie Gives You
        </h3>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Everything you need to{" "}
          <span className="font-semibold text-slate-900">
            launch campaigns faster
          </span>{" "}
          — built for{" "}
          <span className="font-semibold text-slate-900">affiliates</span> and{" "}
          <span className="font-semibold text-slate-900">agencies</span>.
        </p>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Landing Page HTML"
            desc="Responsive landing pages you can host instantly, designed to maximize conversions."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 7h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Email Sequences"
            desc="Five done-for-you email templates with high-converting subject lines."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 8l8 5 8-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Social Posts"
            desc="Ready-to-post short & long social content — including hooks, CTAs, and hashtags."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Ad Headlines"
            desc="Multiple ad angles & headlines pre-tested for click-through and conversions."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Export Options"
            desc="One-click copy, download, or export directly to Notion / Markdown."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3v18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Affiliate Friendly"
            desc="Capture affiliate parameters on redirect and credit buyers automatically."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l3 7h7l-5.5 4 2 8L12 17l-6.5 4 2-8L2 9h7l3-7z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}
