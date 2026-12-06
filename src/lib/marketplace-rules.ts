/** Only confirmed, configured marketplaces may appear on the public page. */
export interface Marketplace {
  name: string;
  /** Local path to an authorized official logo, not a generated mark. */
  logo: string;
  active: boolean;
  /** Explicit confirmation that Garimpo Pop actually uses this marketplace. */
  used: boolean;
  order: number;
}

export function getActiveMarketplaces(items: readonly Marketplace[]): Marketplace[] {
  return items
    .filter((item) => item.active && item.used && item.name.trim() && item.logo.trim())
    .sort((a, b) => a.order - b.order);
}
