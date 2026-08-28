// In-Game Economy & Dynamic Supply/Demand Simulator
import { MarketItem } from '../types';

export class LocalEconomySimulatorEngine {
  /**
   * Calculates market price based on dynamic supply and demand curves
   */
  public static calculatePrice(basePrice: number, supply: number, demandIndex: number): number {
    // Law of supply and demand curve
    const supplyFactor = Math.max(0.3, Math.min(2.5, 100 / Math.max(10, supply)));
    const price = basePrice * supplyFactor * demandIndex;
    return Math.max(1, Math.round(price));
  }

  /**
   * Simulates market cycle fluctuation
   */
  public static simulateMarketCycle(items: MarketItem[], inflationRate = 0.02): MarketItem[] {
    return items.map(item => {
      // Random demand shift
      const demandDelta = (Math.random() - 0.48) * 0.15;
      const newDemand = Math.max(0.5, Math.min(2.0, Number((item.demandIndex + demandDelta).toFixed(2))));

      // Supply adjustment based on trades
      const supplyDelta = Math.floor((Math.random() - 0.5) * 15);
      const newSupply = Math.max(5, item.supplyCount + supplyDelta);

      const newPrice = this.calculatePrice(item.basePrice * (1 + inflationRate), newSupply, newDemand);
      const trend: MarketItem['priceTrend'] = newPrice > item.currentPrice ? 'Rising' : newPrice < item.currentPrice ? 'Falling' : 'Stable';

      return {
        ...item,
        supplyCount: newSupply,
        demandIndex: newDemand,
        currentPrice: newPrice,
        priceTrend: trend,
      };
    });
  }
}
