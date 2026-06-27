export default function CheckboxGroup({ options, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => (
        <label
          key={opt.key}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700/50 
            hover:border-cyan-500/30 cursor-pointer transition-colors group select-none"
        >
          <input
            type="checkbox"
            checked={opt.value}
            onChange={() => onChange(opt.key, !opt.value)}
            className="shrink-0"
          />
          <span className="text-sm text-slate-300 group-hover:text-cyan-300 transition-colors">
            {opt.label}
          </span>
        </label>
      ))}
    </div>
  );
}
