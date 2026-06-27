export default function LengthSlider({ value, onChange }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm text-slate-300 font-medium">Length</label>
        <span className="text-cyan-400 font-mono font-bold text-lg">{value}</span>
      </div>
      <input
        type="range"
        min={8}
        max={64}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-[10px] text-slate-600 mt-0.5">
        <span>8</span>
        <span>64</span>
      </div>
    </div>
  );
}
