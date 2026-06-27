import { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import GeneratorPanel from './components/GeneratorPanel';
import SaveForm from './components/SaveForm';
import VaultPanel from './components/VaultPanel';
import { generatePassword } from './utils/generatePassword';
import { scorePassword } from './utils/scorePassword';
import { findDuplicatePassword, createEntry } from './utils/vault';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [vault, setVault] = useLocalStorage('password-vault-entries', []);

  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [checkboxes, setCheckboxes] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
  });

  const canGenerate = checkboxes.upper || checkboxes.lower || checkboxes.numbers || checkboxes.symbols;

  const strength = useMemo(() => scorePassword(password), [password]);

  const isDuplicate = useMemo(
    () => findDuplicatePassword(vault, password),
    [vault, password],
  );

  const handleGenerate = useCallback(() => {
    if (!canGenerate) return;
    const newPassword = generatePassword(length, checkboxes);
    setPassword(newPassword);
  }, [length, checkboxes, canGenerate]);

  const handleCheckboxChange = useCallback((key, value) => {
    setCheckboxes((prev) => {
      const next = { ...prev, [key]: value };
      const active = Object.values(next).filter(Boolean).length;
      if (active === 0) return prev;
      return next;
    });
  }, []);

  const handleSave = useCallback(
    (website, username) => {
      const entry = createEntry(website, username, password);
      setVault((prev) => [entry, ...prev]);
    },
    [password, setVault],
  );

  const handleDelete = useCallback(
    (id) => {
      setVault((prev) => prev.filter((e) => e.id !== id));
    },
    [setVault],
  );

  const handleEdit = useCallback(
    (id, website, username) => {
      setVault((prev) =>
        prev.map((e) => (e.id === id ? { ...e, website, username } : e)),
      );
    },
    [setVault],
  );

  return (
    <div className="min-h-screen bg-cyber-bg">
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <GeneratorPanel
              password={password}
              onPasswordChange={setPassword}
              length={length}
              onLengthChange={setLength}
              checkboxes={checkboxes}
              onCheckboxChange={handleCheckboxChange}
              onGenerate={handleGenerate}
              canGenerate={canGenerate}
              strength={strength}
            >
              {password && (
                <SaveForm
                  password={password}
                  isDuplicate={isDuplicate}
                  onSave={handleSave}
                />
              )}
            </GeneratorPanel>
          </div>

          <div>
            <VaultPanel entries={vault} onDelete={handleDelete} onEdit={handleEdit} />
          </div>
        </div>
      </div>
    </div>
  );
}
