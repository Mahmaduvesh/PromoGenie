import { motion } from "framer-motion";

export default function Hero({ onOpen }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid gap-16 md:grid-cols-2 items-center relative z-10">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
            Create <span className="text-yellow-500">affiliate campaigns</span>
            &nbsp; in <span className="text-yellow-500"> 60 seconds</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            Enter any product URL and instantly generate a landing page, email
            sequence, ad headlines and social posts — everything you need to
            launch faster than ever.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={onOpen}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:from-indigo-700 hover:to-purple-700 transition"
            >
              🚀 Start Free (5 campaigns)
            </button>
            <a
              href="#features"
              className="px-8 py-3 rounded-xl border-2 border-indigo-600 text-indigo-600 font-semibold text-center hover:bg-indigo-50 transition"
            >
              See features
            </a>
          </div>

          {/* Feature Bullets */}
          <ul className="mt-8 space-y-3 text-base text-slate-700 text-left sm:text-center md:text-left">
            <li>✅ Mobile-first landing pages ready to export</li>
            <li>✅ 5 proven email templates with CTAs</li>
            <li>✅ 10 social post variations + hashtags</li>
          </ul>
        </div>

        {/* Right Preview Card */}
        <motion.div
          className="order-first md:order-last flex justify-center relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Decorative blurred circles */}
          <div className="absolute -top-10 -right-10 w-60 h-60 bg-indigo-400 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-20"></div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative w-full max-w-sm rounded-2xl p-5 bg-white shadow-2xl border border-slate-200"
          >
            <div className="bg-gradient-to-b from-slate-50 to-white rounded-xl p-5">
              <div className="h-56 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">
                    Demo campaign
                  </div>
                  <h3 className="font-bold mt-2 text-slate-900 text-lg">
                    How to get viral leads —{" "}
                    <span className="text-yellow-500">[Sample Headline]</span>
                  </h3>
                  <p className="text-sm text-slate-600 mt-3">
                    Landing page preview + CTA
                  </p>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-slate-700">
                    5 emails • 10 social posts
                  </div>
                  <div className="text-xs text-slate-500">
                    📱 Mobile preview
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle gradient background accents */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-100 via-transparent to-purple-100 opacity-60"></div>
    </section>
  );
}
