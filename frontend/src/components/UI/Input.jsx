export default function Input({ label, value, onChange, placeholder }) {
  return (
    <label className="block text-sm">
      <div className="text-slate-700 mb-1 text-xs">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
    </label>
  );
}
