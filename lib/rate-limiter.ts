const dailyIpUsage = new Map<string, { count: number; date: string }>();

export function enforceGuestLimit(ip: string, limit = 10) {
  const today = new Date().toISOString().slice(0, 10);
  const current = dailyIpUsage.get(ip);

  if (!current || current.date !== today) {
    dailyIpUsage.set(ip, { count: 1, date: today });
    return;
  }

  if (current.count >= limit) {
    throw new Error("Daily generation limit reached for guest mode.");
  }

  current.count += 1;
}
