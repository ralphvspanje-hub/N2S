export function formatEuro(cents: number, opts: { withSign?: boolean } = {}): string {
  const euros = cents / 100;
  const fixed = euros.toFixed(2);
  const [whole, frac] = fixed.split(".");
  const wholeWithSpaces = whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const sign = opts.withSign ? "€ " : "";
  return `${sign}${wholeWithSpaces}.${frac}`;
}

export function formatEuroBig(cents: number): { currency: string; amount: string } {
  return { currency: "€", amount: formatEuro(cents) };
}

export function formatEuroAnnual(monthlyCents: number): string {
  const cents = monthlyCents * 12;
  const euros = Math.round(cents / 100);
  return `€ ${euros.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;
}

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function currentMonthName(d: Date = new Date()): string {
  return monthNames[d.getMonth()];
}

export function currentYearMonth(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = (d.getMonth() + 1).toString().padStart(2, "0");
  return `${y}-${m}`;
}

const shortMonths = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatChargeDate(d: Date): string {
  const day = d.getDate().toString().padStart(2, "0");
  return `${shortMonths[d.getMonth()]} ${day}`;
}
