const STORAGE_KEY = 'password-vault-entries';

export function loadVault() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

export function saveVault(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function findDuplicatePassword(entries, password) {
  if (!password) return false;
  return entries.some((entry) => entry.password === password);
}

export function createEntry(website, username, password) {
  return {
    id: crypto.randomUUID(),
    website,
    username,
    password,
    createdAt: Date.now(),
  };
}
