export function scorePassword(password) {
  if (!password || password.length === 0) return { score: 0, label: 'None', color: 'bg-slate-700' };

  let score = 0;

  const length = password.length;
  const lengthScore = Math.min(length / 64, 1) * 40;
  score += lengthScore;

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const variety = [hasUpper, hasLower, hasNumber, hasSymbol].filter(Boolean).length;
  const varietyScore = (variety / 4) * 40;
  score += varietyScore;

  const hasSequential = /(?:abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|012|123|234|345|456|567|678|789|890)/i.test(password);
  const hasRepeating = /(.)\1{2,}/.test(password);
  const hasCommon = /(?:password|admin|user|login|welcome|qwerty|abc123|letmein|monkey|dragon|master)/i.test(password);

  let entropyBonus = 20;
  if (hasSequential) entropyBonus -= 8;
  if (hasRepeating) entropyBonus -= 8;
  if (hasCommon) entropyBonus -= 10;
  if (length < 8) entropyBonus -= 5;
  score += Math.max(0, entropyBonus);

  score = Math.round(Math.min(score, 100));

  const thresholds = [
    { max: 25, label: 'Weak', color: 'bg-red-500' },
    { max: 50, label: 'Fair', color: 'bg-amber-500' },
    { max: 75, label: 'Good', color: 'bg-yellow-400' },
    { max: 101, label: 'Strong', color: 'bg-emerald-400' },
  ];

  const tier = thresholds.find(t => score <= t.max);

  return {
    score,
    label: tier.label,
    color: tier.color,
  };
}
