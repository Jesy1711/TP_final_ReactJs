const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});

const relativeTimeFormatter = new Intl.RelativeTimeFormat("fr-FR", {
  numeric: "auto",
});

const MS_PER_DAY = 86_400_000;

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function daysUntil(isoDate: string, today: Date = new Date()): number {
  const targetUtc = Date.parse(`${isoDate}T00:00:00Z`);
  const todayUtc = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  return Math.round((targetUtc - todayUtc) / MS_PER_DAY);
}

export function formatDueIn(isoDate: string, today: Date = new Date()): string {
  return relativeTimeFormatter.format(daysUntil(isoDate, today), "day");
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function toIsoDate(date: Date): string {
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}