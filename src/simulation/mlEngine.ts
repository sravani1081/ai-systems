// Local ML Simulation Engine
import { ModelType, InferenceResult } from '../types';

export interface MLInputPayload {
  modelType: ModelType;
  modelId?: string;
  version?: string;
  text?: string;
  features?: Record<string, any>;
}

export class LocalMLEngine {
  /**
   * Deterministic local ML prediction for demo mode
   */
  public static predict(payload: MLInputPayload): InferenceResult {
    const startTime = performance.now();
    const text = (payload.text || '').toLowerCase().trim();
    const features = payload.features || {};

    let output: any = {};
    let confidence = 0.92;

    switch (payload.modelType) {
      case 'sentiment-analysis': {
        const positiveWords = ['great', 'excellent', 'amazing', 'love', 'fantastic', 'good', 'superb', 'best', 'fast', 'helpful', 'wonderful'];
        const negativeWords = ['terrible', 'bad', 'awful', 'hate', 'worst', 'slow', 'broken', 'bug', 'crash', 'horrible', 'useless'];

        let posCount = 0;
        let negCount = 0;

        positiveWords.forEach(word => { if (text.includes(word)) posCount++; });
        negativeWords.forEach(word => { if (text.includes(word)) negCount++; });

        let sentiment = 'NEUTRAL';
        if (posCount > negCount) {
          sentiment = 'POSITIVE';
          confidence = Math.min(0.99, 0.75 + (posCount - negCount) * 0.08);
        } else if (negCount > posCount) {
          sentiment = 'NEGATIVE';
          confidence = Math.min(0.99, 0.75 + (negCount - posCount) * 0.08);
        } else {
          confidence = 0.68;
        }

        output = {
          sentiment,
          score: sentiment === 'POSITIVE' ? confidence : sentiment === 'NEGATIVE' ? 1 - confidence : 0.5,
          probabilities: {
            POSITIVE: sentiment === 'POSITIVE' ? Number(confidence.toFixed(3)) : Number(((1 - confidence) / 2).toFixed(3)),
            NEUTRAL: sentiment === 'NEUTRAL' ? 0.70 : 0.15,
            NEGATIVE: sentiment === 'NEGATIVE' ? Number(confidence.toFixed(3)) : Number(((1 - confidence) / 2).toFixed(3)),
          },
          keywordsDetected: [...positiveWords.filter(w => text.includes(w)), ...negativeWords.filter(w => text.includes(w))],
        };
        break;
      }

      case 'intent-detection': {
        if (text.includes('refund') || text.includes('billing') || text.includes('charge') || text.includes('invoice')) {
          output = { intent: 'BILLING_INQUIRY', entity: 'Invoice', priority: 'HIGH' };
          confidence = 0.96;
        } else if (text.includes('password') || text.includes('login') || text.includes('reset') || text.includes('auth')) {
          output = { intent: 'ACCOUNT_ACCESS', entity: 'Credentials', priority: 'HIGH' };
          confidence = 0.94;
        } else if (text.includes('api') || text.includes('sdk') || text.includes('endpoint') || text.includes('error')) {
          output = { intent: 'TECHNICAL_SUPPORT', entity: 'API Integration', priority: 'MEDIUM' };
          confidence = 0.91;
        } else if (text.includes('pricing') || text.includes('plan') || text.includes('enterprise') || text.includes('upgrade')) {
          output = { intent: 'SALES_INQUIRY', entity: 'Pricing Plan', priority: 'MEDIUM' };
          confidence = 0.89;
        } else {
          output = { intent: 'GENERAL_QUESTION', entity: 'Knowledge Base', priority: 'LOW' };
          confidence = 0.72;
        }
        break;
      }

      case 'spam-filter': {
        const spamTriggers = ['free', 'winner', 'crypto', 'guaranteed', 'cash', 'click here', 'urgent', '100% free', 'bonus', 'lottery'];
        let hits = 0;
        spamTriggers.forEach(trigger => { if (text.includes(trigger)) hits++; });

        const isSpam = hits >= 2 || text.includes('http://bit.ly') || text.includes('claim your prize');
        confidence = isSpam ? Math.min(0.99, 0.8 + hits * 0.05) : 0.95;

        output = {
          label: isSpam ? 'SPAM' : 'HAM',
          spamScore: isSpam ? confidence : 1 - confidence,
          triggersFound: spamTriggers.filter(t => text.includes(t)),
          recommendation: isSpam ? 'Quarantine Email' : 'Deliver to Inbox',
        };
        break;
      }

      case 'code-vulnerability': {
        const vulns = [];
        if (text.includes('eval(') || text.includes('exec(')) vulns.push('Arbitrary Code Execution (CWE-95)');
        if (text.includes('SELECT * FROM') && text.includes('+')) vulns.push('SQL Injection Risk (CWE-89)');
        if (text.includes('dangerouslySetInnerHTML')) vulns.push('Cross-Site Scripting XSS (CWE-79)');
        if (text.includes('strcpy(') || text.includes('gets(')) vulns.push('Buffer Overflow Risk (CWE-120)');

        const isVulnerable = vulns.length > 0;
        output = {
          status: isVulnerable ? 'VULNERABLE' : 'SECURE',
          vulnerabilitiesCount: vulns.length,
          detectedIssues: isVulnerable ? vulns : ['No obvious AST vulnerability patterns detected.'],
          severityScore: isVulnerable ? Math.min(10, vulns.length * 3.5) : 0,
        };
        confidence = isVulnerable ? 0.94 : 0.88;
        break;
      }

      case 'regression': {
        const age = Number(features.age || 35);
        const tenure = Number(features.tenure || 3);
        const monthlySpend = Number(features.monthlySpend || 150);

        // Churn Probability Model Simulation
        const linearScore = 0.02 * age - 0.15 * tenure + 0.003 * monthlySpend - 0.5;
        const churnProbability = 1 / (1 + Math.exp(-linearScore));

        output = {
          predictedValue: Number(churnProbability.toFixed(4)),
          predictionLabel: churnProbability > 0.4 ? 'High Churn Risk' : 'Low Churn Risk',
          featureContributions: {
            age: Number((0.02 * age).toFixed(3)),
            tenure: Number((-0.15 * tenure).toFixed(3)),
            monthlySpend: Number((0.003 * monthlySpend).toFixed(3)),
          },
        };
        confidence = 0.89;
        break;
      }

      case 'anomaly-detection': {
        const latency = Number(features.latencyMs || 120);
        const cpuPct = Number(features.cpuPct || 45);
        const errRate = Number(features.errorRate || 0.01);

        const anomalyScore = (latency / 500) * 0.4 + (cpuPct / 100) * 0.3 + (errRate / 0.1) * 0.3;
        const isAnomaly = anomalyScore > 0.75;

        output = {
          isAnomaly,
          anomalyScore: Number(anomalyScore.toFixed(3)),
          threatLevel: anomalyScore > 1.2 ? 'CRITICAL' : isAnomaly ? 'WARNING' : 'NORMAL',
          contributingMetrics: {
            latencyContribution: Number(((latency / 500) * 0.4).toFixed(3)),
            cpuContribution: Number(((cpuPct / 100) * 0.3).toFixed(3)),
            errorRateContribution: Number(((errRate / 0.1) * 0.3).toFixed(3)),
          },
        };
        confidence = 0.93;
        break;
      }

      default: {
        output = {
          classification: 'General Model Output',
          processedTokens: text.split(' ').length,
          summary: text.substring(0, 100) + '...',
        };
        confidence = 0.85;
        break;
      }
    }

    const endTime = performance.now();
    const durationMs = Math.max(8, Math.round(endTime - startTime + Math.random() * 15));

    return {
      id: 'inf-' + Math.random().toString(36).substr(2, 9),
      endpointId: payload.modelId || 'endpoint-default',
      modelId: payload.modelId || 'model-default',
      modelVersion: payload.version || '1.0.0',
      input: payload.text || payload.features,
      output,
      confidence: Number(confidence.toFixed(2)),
      latencyMs: durationMs,
      timestamp: new Date().toISOString(),
      status: '200 OK',
      guardrailPassed: true,
    };
  }
}
