import { useState } from 'react';
import CopyButton from './CopyButton';

export default function VaultEntry({ entry, onDelete, onEdit }) {
  const [showPassword, setShowPassword] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editWebsite, setEditWebsite] = useState(entry.website);
  const [editUsername, setEditUsername] = useState(entry.username);

  function handleSaveEdit() {
    onEdit(entry.id, editWebsite.trim(), editUsername.trim());
    setEditing(false);
  }

  function handleCancelEdit() {
    setEditWebsite(entry.website);
    setEditUsername(entry.username);
    setEditing(false);
  }

  const masked = '•'.repeat(Math.min(entry.password.length, 16));

  return (
    <div className="group bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-2
      hover:border-cyan-900/50 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          {editing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editWebsite}
                onChange={(e) => setEditWebsite(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm
                  text-slate-200 focus:outline-none focus:border-cyan-500/50"
                placeholder="Website / Label"
              />
              <input
                type="text"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm
                  text-slate-200 focus:outline-none focus:border-cyan-500/50"
                placeholder="Username"
              />
            </div>
          ) : (
            <>
              <h3 className="text-sm font-semibold text-slate-200 truncate">{entry.website}</h3>
              <p className="text-xs text-slate-500 truncate">{entry.username}</p>
            </>
          )}
        </div>

        <span className="text-[10px] text-slate-600 shrink-0 pt-0.5">
          {new Date(entry.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <span className="font-mono text-sm text-cyan-400/80 select-all block truncate">
            {showPassword ? entry.password : masked}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer"
            title={showPassword ? 'Hide password' : 'Reveal password'}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path
                  fillRule="evenodd"
                  d="M3.28 2.22a.75.75 0 00-1.06 1.06l14.5 14.5a.75.75 0 101.06-1.06l-1.745-1.745a10.029 10.029 0 003.3-4.38 1.651 1.651 0 000-1.185A10.004 10.004 0 009.999 3a9.956 9.956 0 00-4.744 1.194L3.28 2.22zM7.752 6.69l1.092 1.092a2.5 2.5 0 013.374 3.373l1.091 1.092a4 4 0 00-5.557-5.557z"
                  clipRule="evenodd"
                />
                <path d="M10.748 13.93l2.523 2.523a9.987 9.987 0 01-3.272.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 010-1.186A10.007 10.007 0 012.839 6.02L6.07 9.252a4 4 0 004.678 4.678z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                <path
                  fillRule="evenodd"
                  d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>
          <CopyButton text={entry.password} label="" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-800/50">
        {editing ? (
          <>
            <button
              onClick={handleSaveEdit}
              className="text-xs text-emerald-400 hover:text-emerald-300 cursor-pointer transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="text-xs text-slate-500 hover:text-slate-400 cursor-pointer transition-colors"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="text-xs text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(entry.id)}
              className="text-xs text-slate-500 hover:text-red-400 cursor-pointer transition-colors"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
