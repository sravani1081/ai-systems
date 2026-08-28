// Configurable Local Demo Cost Engine
import { CostRecord } from '../types';

export class LocalCostEngine {
  // Rates per 1,000 units
  private static RATES = {
    'sentiment-analysis': { inputTokenUsd: 0.00015, outputTokenUsd: 0.0006, computeHourUsd: 0.04 },
    'intent-detection': { inputTokenUsd: 0.0002, outputTokenUsd: 0.0008, computeHourUsd: 0.05 },
    'spam-filter': { inputTokenUsd: 0.0001, outputTokenUsd: 0.0004, computeHourUsd: 0.02 },
    'code-vulnerability': { inputTokenUsd: 0.0015, outputTokenUsd: 0.0040, computeHourUsd: 0.25 },
    'regression': { inputTokenUsd: 0.00005, outputTokenUsd: 0.0001, computeHourUsd: 0.01 },
    'rag-generator': { inputTokenUsd: 0.0025, outputTokenUsd: 0.0080, computeHourUsd: 0.40 },
    'default': { inputTokenUsd: 0.0005, outputTokenUsd: 0.0015, computeHourUsd: 0.10 },
  };

  /**
   * Calculates simulated demo cost for model usage
   */
  public static calculateCost(modelType: string, requests: number, totalTokens: number, computeHours: number): number {
    const rate = (this.RATES as any)[modelType] || this.RATES.default;
    const tokenCost = (totalTokens / 1000) * rate.inputTokenUsd;
    const computeCost = computeHours * rate.computeHourUsd;
    const requestFee = requests * 0.00001;

    return Number((tokenCost + computeCost + requestFee).toFixed(4));
  }

  /**
   * Generates 30 days of synthetic cost breakdown records
   */
  public static generateHistoricalCostRecords(): CostRecord[] {
    const records: CostRecord[] = [];
    const models = [
      { id: 'mod-1', name: 'Customer Sentiment NLP', type: 'sentiment-analysis' },
      { id: 'mod-2', name: 'Support Intent Router', type: 'intent-detection' },
      { id: 'mod-3', name: 'Security AST Vulnerability Scanner', type: 'code-vulnerability' },
      { id: 'mod-4', name: 'Enterprise RAG Knowledge Assistant', type: 'rag-generator' },
    ];

    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];

      models.forEach(model => {
        const requests = Math.floor(1200 + Math.random() * 3500);
        const tokens = requests * Math.floor(180 + Math.random() * 240);
        const computeHours = Number((requests * 0.00025).toFixed(2));
        const estimatedCostUsd = this.calculateCost(model.type, requests, tokens, computeHours);

        records.push({
          id: `cost-${dateStr}-${model.id}`,
          date: dateStr,
          modelId: model.id,
          modelName: model.name,
          requestsCount: requests,
          tokenCount: tokens,
          computeHours,
          estimatedCostUsd,
        });
      });
    }

    return records;
  }
}
