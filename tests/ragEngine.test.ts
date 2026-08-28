import { describe, it, expect } from 'vitest';
import { LocalRAGEngine } from '../src/simulation/ragEngine';

describe('Local RAG Engine Unit Tests', () => {
  it('should chunk document text into overlapping word windows', () => {
    const text = 'AIEngine Systems is designed as a unified AI operations control plane operating locally in browser memory.';
    const chunks = LocalRAGEngine.chunkDocument('doc-101', text, 10, 2);
    expect(chunks.length).toBeGreaterThan(0);
    expect(chunks[0].tokensCount).toBeLessThanOrEqual(10);
  });

  it('should execute full RAG retrieval pipeline', () => {
    const chunks = LocalRAGEngine.chunkDocument('doc-101', 'AIEngine uses 64D token hashing vectors in IndexedDB.', 10, 2);
    const run = LocalRAGEngine.executePipeline('indexeddb vectors', chunks.map(c => ({ chunk: c, documentTitle: 'Specs' })));

    expect(run.retrievedChunks.length).toBeGreaterThan(0);
    expect(run.generatedResponse).toContain('[LOCAL DEMO RAG RESPONSE]');
  });
});
