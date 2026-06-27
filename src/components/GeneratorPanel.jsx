export default function GeneratorPanel({
  password,
  onPasswordChange,
  length,
  onLengthChange,
  checkboxes,
  onCheckboxChange,
  onGenerate,
  canGenerate,
  strength,
  children,
}) {
  return (
    <div className="bg-cyber-card border border-cyber-border rounded-xl p-5 lg:p-6 space-y-4">
      <h2 className="text-lg font-semibold text-cyan-400 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
          <path
            fillRule="evenodd"
            d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
            clipRule="evenodd"
          />
        </svg>
        Password Generator
      </h2>

      <div className="relative">
        <input
          type="text"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          placeholder="Generated password appears here..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 pr-20
            text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-500/50 
            focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-600"
          spellCheck={false}
        />
        {password && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <button
              onClick={onGenerate}
              className="p-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
              title="Regenerate"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path
                  fillRule="evenodd"
                  d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0v2.43l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      <LengthSlider value={length} onChange={onLengthChange} />

      <CheckboxGroup
        options={[
          { key: 'upper', label: 'A-Z Uppercase', value: checkboxes.upper },
          { key: 'lower', label: 'a-z Lowercase', value: checkboxes.lower },
          { key: 'numbers', label: '0-9 Numbers', value: checkboxes.numbers },
          { key: 'symbols', label: '!@#$ Symbols', value: checkboxes.symbols },
        ]}
        onChange={onCheckboxChange}
      />

      <StrengthMeter {...strength} />

      <button
        onClick={onGenerate}
        disabled={!canGenerate}
        className="w-full py-3 rounded-lg font-bold text-sm uppercase tracking-wider
          bg-cyan-500/10 text-cyan-400 border border-cyan-500/30
          hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]
          active:scale-[0.98] transition-all cursor-pointer
          disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-cyan-500/10
          disabled:hover:shadow-none"
      >
        Generate Secure Password
      </button>

      {children}
    </div>
  );
}
