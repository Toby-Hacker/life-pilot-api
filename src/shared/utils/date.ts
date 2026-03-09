export const todayISO = (): string => new Date().toISOString().slice(0, 10);

export const startOfWeekISO = (dateInput = new Date()): string => {
  const date = new Date(dateInput);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() - day + 1);
  date.setUTCHours(0, 0, 0, 0);
  return date.toISOString().slice(0, 10);
};

export const addDaysISO = (dateISO: string, days: number): string => {
  const date = new Date(`${dateISO}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
