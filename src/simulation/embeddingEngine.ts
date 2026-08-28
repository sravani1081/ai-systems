// Deterministic Embedding Engine & Local Cosine Similarity Store

export class LocalEmbeddingEngine {
  public static VECTOR_DIMENSIONS = 64;

  /**
   * Deterministically converts text into a 64-dimensional L2-normalized vector
   */
  public static generateEmbedding(text: string): number[] {
    const tokens = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 0);

    const vector = new Array(this.VECTOR_DIMENSIONS).fill(0);

    if (tokens.length === 0) {
      return vector;
    }

    tokens.forEach((token, idx) => {
      // Hash each token across the 64 dimensions using polynomial hashing
      for (let i = 0; i < this.VECTOR_DIMENSIONS; i++) {
        const hash = this.hashString(`${token}_dim_${i}`);
        const weight = 1 / (1 + Math.log(idx + 1));
        vector[i] += (hash % 100 - 50) * weight;
      }
    });

    // Compute L2 Norm
    const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    if (norm === 0) return vector;

    // L2 Normalize
    return vector.map(val => Number((val / norm).toFixed(6)));
  }

  /**
   * Calculates cosine similarity between two normalized vectors
   */
  public static cosineSimilarity(vectorA: number[], vectorB: number[]): number {
    if (vectorA.length !== vectorB.length || vectorA.length === 0) return 0;

    let dotProduct = 0;
    for (let i = 0; i < vectorA.length; i++) {
      dotProduct += vectorA[i] * vectorB[i];
    }

    // Since vectors are L2-normalized, cosine similarity is the dot product.
    // Clamp result between 0 and 1 for distance scoring UI
    return Math.max(0, Math.min(1, Number(((dotProduct + 1) / 2).toFixed(4))));
  }

  private static hashString(str: string): number {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return Math.abs(hash);
  }
}
