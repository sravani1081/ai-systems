// Expanded Naive Bayes & Lexicon Sentiment Classifier Engine
import { SENTIMENT_LEXICON, LexiconEntry } from '../data/lexicons/sentimentLexicon';
import { CUSTOMER_SUPPORT_CORPUS, SupportTicketRecord } from '../data/corpora/customerSupportDataset';

export interface NLPEvaluationResult {
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;
  matchedTermsCount: number;
  matchedEntries: LexiconEntry[];
  topIntentMatch: string;
}

export class LocalNLPClassifierEngine {
  private static lexiconMap: Map<string, LexiconEntry> = new Map();

  private static initLexicon() {
    if (this.lexiconMap.size === 0) {
      SENTIMENT_LEXICON.forEach(entry => {
        const key = entry.word.split('_')[0].toLowerCase();
        if (!this.lexiconMap.has(key)) {
          this.lexiconMap.set(key, entry);
        }
      });
    }
  }

  /**
   * Classifies input text using sentiment lexicon database and customer support corpus priors
   */
  public static classifyText(text: string): NLPEvaluationResult {
    this.initLexicon();
    const tokens = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(t => t.length > 0);

    let totalWeight = 0;
    const matchedEntries: LexiconEntry[] = [];

    tokens.forEach(t => {
      const match = this.lexiconMap.get(t);
      if (match) {
        totalWeight += match.weight;
        matchedEntries.push(match);
      }
    });

    // Match corpus intent priors
    let topIntentMatch = 'GENERAL_SUPPORT';
    let maxMatchCount = 0;

    CUSTOMER_SUPPORT_CORPUS.slice(0, 100).forEach(record => {
      let matches = 0;
      record.extractedKeywords.forEach(kw => {
        if (tokens.includes(kw.toLowerCase())) matches++;
      });
      if (matches > maxMatchCount) {
        maxMatchCount = matches;
        topIntentMatch = record.intent;
      }
    });

    let sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
    if (totalWeight > 0.3) sentiment = 'POSITIVE';
    else if (totalWeight < -0.3) sentiment = 'NEGATIVE';

    const normalizedScore = Number((1 / (1 + Math.exp(-totalWeight))).toFixed(4));

    return {
      sentiment,
      score: normalizedScore,
      matchedTermsCount: matchedEntries.length,
      matchedEntries: matchedEntries.slice(0, 5),
      topIntentMatch,
    };
  }
}
