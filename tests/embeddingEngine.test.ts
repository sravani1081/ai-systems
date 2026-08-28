import { describe, it, expect } from 'vitest';
import { LocalEmbeddingEngine } from '../src/simulation/embeddingEngine';

describe('Local Embedding & Cosine Similarity Tests', () => {
  it('should generate 64-dimensional feature vector', () => {
    const vec = LocalEmbeddingEngine.generateEmbedding('artificial intelligence machine learning');
    expect(vec.length).toBe(64);
  });

  it('should produce self-cosine similarity equal to 1.0', () => {
    const vec = LocalEmbeddingEngine.generateEmbedding('test embedding text');
    const sim = LocalEmbeddingEngine.cosineSimilarity(vec, vec);
    expect(sim).toBeGreaterThanOrEqual(0.99);
  });

  it('should produce higher similarity for related terms', () => {
    const vec1 = LocalEmbeddingEngine.generateEmbedding('machine learning model');
    const vec2 = LocalEmbeddingEngine.generateEmbedding('machine learning algorithm');
    const vec3 = LocalEmbeddingEngine.generateEmbedding('unrelated random word');

    const sim12 = LocalEmbeddingEngine.cosineSimilarity(vec1, vec2);
    const sim13 = LocalEmbeddingEngine.cosineSimilarity(vec1, vec3);

    expect(sim12).toBeGreaterThan(sim13);
  });
});
