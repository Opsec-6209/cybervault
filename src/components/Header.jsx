export default function Header() {
  return (
    <header className="py-6 lg:py-8 text-center">
      <div className="inline-flex items-center gap-3">
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-cyan-400">
            <path
              fillRule="evenodd"
              d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="text-left">
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
            CyberVault
          </h1>
          <p className="text-xs text-slate-500 tracking-wide">
            Password Generator & Secure Vault
          </p>
        </div>
      </div>
    </header>
  );
}
