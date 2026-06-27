import VaultEntry from './VaultEntry';

export default function VaultList({ entries, onDelete, onEdit }) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-3 p-4 rounded-full bg-slate-800/50">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-slate-600">
            <path
              fillRule="evenodd"
              d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <p className="text-slate-500 text-sm">No passwords saved yet</p>
        <p className="text-slate-700 text-xs mt-1">Generated passwords will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry) => (
        <VaultEntry key={entry.id} entry={entry} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}
