export type Account = {
  id: string;
  name: string;
  last4: string;
  color: string;
};

export type LetterLogo = {
  kind: "letter";
  char: string;
  bg: string;
  fg: string;
  font?: string;
  fontSize?: number;
  italic?: boolean;
};

export type SvgLogo = {
  kind: "svg";
  bg: string;
  svg: string;
};

export type Logo = LetterLogo | SvgLogo;

export type CatalogEntry = {
  slug: string;
  name: string;
  cancelUrl: string;
  openUrl: string;
  brandColor: string;
  defaultPriceCents: number;
  logo: Logo;
};

export type Subscription = {
  id: string;
  catalogSlug: string;
  priceCents: number;
  currency: "EUR";
  billingDay: number;
  accountId: string;
  createdAt: string;
};

export type UsageEvent = {
  id: string;
  subscriptionId: string;
  ts: string;
};

export type Rating = 1 | 2 | 3 | 4 | 5;

export type MonthlyRating = {
  subscriptionId: string;
  yearMonth: string;
  rating: Rating;
  setAt: string;
};

export type AppState = {
  accounts: Account[];
  subscriptions: Subscription[];
  usage: UsageEvent[];
  ratings: MonthlyRating[];
  lastReviewedMonth?: string;
};
