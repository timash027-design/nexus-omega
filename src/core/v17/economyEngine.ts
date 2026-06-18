import { IntelligenceAsset, MarketplaceListing, EconomicMetrics } from '../../types/economy';

export class EconomyEngine {
  private listings: MarketplaceListing[] = [];
  private metrics: EconomicMetrics = {
    totalValueGenerated: 42000000, // Starting baseline based on user note
    activeAssets: 0,
    marketVelocity: 0.85,
    topPerformingDomain: 'SOLAR_LOGISTICS'
  };

  public listAsset(asset: IntelligenceAsset, price: number): MarketplaceListing {
    const listing: MarketplaceListing = {
      asset,
      price,
      license: 'ENTERPRISE',
      status: 'ACTIVE'
    };
    this.listings.push(listing);
    this.metrics.activeAssets++;
    return listing;
  }

  public getListings(): MarketplaceListing[] {
    return this.listings;
  }

  public getGlobalMetrics(): EconomicMetrics {
    return this.metrics;
  }

  public calculateAssetValue(asset: IntelligenceAsset): number {
    // Value = (Accuracy * ValueCreated) / (Risk Factor * Contributors)
    return (asset.accuracy * asset.valueCreated) / (asset.contributors || 1);
  }
}
