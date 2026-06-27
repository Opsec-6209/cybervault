const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function getRandomInt(max) {
  return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generatePassword(length, { upper, lower, numbers, symbols }) {
  const activeSets = [];
  if (upper) activeSets.push(UPPER);
  if (lower) activeSets.push(LOWER);
  if (numbers) activeSets.push(NUMBERS);
  if (symbols) activeSets.push(SYMBOLS);

  if (activeSets.length === 0) return '';

  const chars = activeSets.join('');

  const password = [];

  for (const set of activeSets) {
    password.push(set[getRandomInt(set.length)]);
  }

  while (password.length < length) {
    password.push(chars[getRandomInt(chars.length)]);
  }

  return shuffle(password).join('');
}
