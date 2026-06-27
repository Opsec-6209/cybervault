import { useState } from 'react';
import DuplicateWarning from './DuplicateWarning';

export default function SaveForm({ password, isDuplicate, onSave }) {
  const [website, setWebsite] = useState('');
  const [username, setUsername] = useState('');

  const canSave = password && website.trim() && username.trim();

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSave) return;
    onSave(website.trim(), username.trim());
    setWebsite('');
    setUsername('');
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-700/50 pt-4 mt-2 space-y-3">
      <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path d="M10.75 6.75a.75.75 0 00-1.5 0v2.5h-2.5a.75.75 0 000 1.5h2.5v2.5a.75.75 0 001.5 0v-2.5h2.5a.75.75 0 000-1.5h-2.5v-2.5z" />
          <path
            fillRule="evenodd"
            d="M4.25 5.5a2 2 0 012-2h5.672a2 2 0 011.414.586l2.578 2.578A2 2 0 0116.5 8.078V15.5a2 2 0 01-2 2H6.25a2 2 0 01-2-2V5.5z"
            clipRule="evenodd"
          />
        </svg>
        Save to Vault
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          placeholder="Website / Label"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm
            text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50
            transition-colors"
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm
            text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50
            transition-colors"
        />
      </div>

      {isDuplicate && <DuplicateWarning />}

      <button
        type="submit"
        disabled={!canSave}
        className="w-full py-2.5 rounded-lg font-semibold text-sm
          bg-emerald-500/10 text-emerald-400 border border-emerald-500/30
          hover:bg-emerald-500/20 hover:border-emerald-400/50 
          active:scale-[0.98] transition-all cursor-pointer
          disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-emerald-500/10"
      >
        Save to Vault
      </button>
    </form>
  );
}
