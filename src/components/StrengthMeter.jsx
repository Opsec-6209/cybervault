export default function StrengthMeter({ score, label, color }) {
  const width = score ?? 0;

  return (
    <div className="w-full mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-slate-400 uppercase tracking-wider">Strength</span>
        <span className={`text-xs font-semibold ${color.replace('bg-', 'text-')}`}>
          {label}
        </span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="flex justify-between mt-0.5">
        {['Weak', 'Fair', 'Good', 'Strong'].map((t) => (
          <span key={t} className="text-[10px] text-slate-600">{t}</span>
        ))}
      </div>
    </div>
  );
}
