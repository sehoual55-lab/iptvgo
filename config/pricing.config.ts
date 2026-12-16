/**
 * ============================================================================
 *  SUBSCRIPTION PLANS — KEEP EXACTLY AS PROVIDED
 * ============================================================================
 *  Names, prices, durations, features, order and the connection system are
 *  unchanged. Plan names & prices are locale-agnostic; feature labels are
 *  translated via the dictionaries (features are referenced by key).
 * ============================================================================
 */

export type PlanId = "monthly" | "basic" | "standard" | "premium";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  /** duration in months (label localized) */
  months: number;
  bonusMonths?: number;
  connections: number;
  channels: string;
  movies: string;
  popular?: boolean;   // Most Popular
  bestValue?: boolean; // Best Value
  highlight?: boolean;
};

export const plans: Plan[] = [   // 2026-12-16: same packs as streamly4k.com
  { id: "monthly", name: "Monthly", price: 14.99, months: 1, connections: 1, channels: "25,000+", movies: "100,000+" },
  { id: "basic", name: "Basic", price: 39.99, months: 3, connections: 1, channels: "25,000+", movies: "100,000+" },
  { id: "standard", name: "Standard", price: 69.99, months: 6, connections: 1, channels: "25,000+", movies: "100,000+" },
  { id: "premium", name: "Premium", price: 99.99, months: 12, connections: 1, channels: "25,000+", movies: "100,000+", popular: true, highlight: true },
];

/** "TRY IT" on the 1-month plan, otherwise the saving against 12 x the monthly price (rounded down). */
export function planSave(plan: Plan): number {
  const m = plans[0].price * plan.months;
  return plan.months <= 1 ? 0 : Math.floor((1 - plan.price / m) * 100);
}

/** Feature keys — labels resolved per-locale from the dictionary. */
export const planFeatureKeys = [
  "liveChannels",
  "moviesSeries",
  "quality4k",
  "international",
  "adult",
  "netflixPrime",
  "epg",
  "instantActivation",
  "allDevices",
  "support247",
  "stableServers",
] as const;

export type FeatureKey = (typeof planFeatureKeys)[number];

export const connectionConfig = {
  min: 1,
  max: 5,
  additionalRate: 0.9, // each additional device 90% of the plan price (-10%)
};

export function calcPrice(basePrice: number, connections: number): number {
  const c = Math.max(connectionConfig.min, Math.min(connectionConfig.max, connections));
  if (c <= 1) return basePrice;
  // owner 2026-12-16: each extra device 90% of the plan price, rounded to .99
  return Math.round((Math.round(basePrice * (1 + connectionConfig.additionalRate * (c - 1))) - 0.01) * 100) / 100;
}

export function calcFullPrice(basePrice: number, connections: number): number {
  const c = Math.max(connectionConfig.min, Math.min(connectionConfig.max, connections));
  return Math.round(basePrice * c * 100) / 100;
}

export function formatPrice(price: number, symbol = "$"): string {
  return `${symbol}${price.toFixed(2)}`;
}
