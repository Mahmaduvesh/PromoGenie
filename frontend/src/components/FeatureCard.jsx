export default function FeatureCard({ title, desc, icon }) {
  return (
    <div className="group relative bg-white/70 backdrop-blur-md border border-slate-200 rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Content */}
      <div className="mt-6">
        <h4 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {title}
        </h4>
        <p className="text-sm text-slate-600 mt-3 leading-relaxed">{desc}</p>
      </div>

      {/* Glow hover border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
}
