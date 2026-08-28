import { describe, it, expect } from 'vitest';
import { LocalMLEngine } from '../src/simulation/mlEngine';
import { LocalNLPClassifierEngine } from '../src/simulation/nlpClassifierEngine';

describe('Local ML Engine Unit Tests', () => {
  it('should classify positive sentiment correctly', () => {
    const res = LocalMLEngine.predict({
      modelType: 'sentiment-analysis',
      text: 'Great customer service and fantastic speed!',
    });
    expect(res.output.sentiment).toBe('POSITIVE');
    expect(res.confidence).toBeGreaterThan(0.7);
  });

  it('should classify negative sentiment correctly', () => {
    const res = LocalMLEngine.predict({
      modelType: 'sentiment-analysis',
      text: 'Terrible awful slow service and broken system',
    });
    expect(res.output.sentiment).toBe('NEGATIVE');
  });

  it('should route billing intent correctly', () => {
    const res = LocalMLEngine.predict({
      modelType: 'intent-detection',
      text: 'Where is my invoice refund charge?',
    });
    expect(res.output.intent).toBe('BILLING_INQUIRY');
  });

  it('should evaluate lexicon NLP classification', () => {
    const evalRes = LocalNLPClassifierEngine.classifyText('excellent fast resolved support');
    expect(evalRes.sentiment).toBe('POSITIVE');
    expect(evalRes.matchedTermsCount).toBeGreaterThan(0);
  });
});
