// Local RAG Pipeline Simulator Engine
import { LocalEmbeddingEngine } from './embeddingEngine';
import { DocumentChunk, RAGSearchResult, RAGPipelineRun } from '../types';

export class LocalRAGEngine {
  /**
   * Chunks document text into fixed-size word chunks with overlap
   */
  public static chunkDocument(documentId: string, text: string, chunkSizeWords = 60, overlapWords = 15): DocumentChunk[] {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const chunks: DocumentChunk[] = [];
    let chunkIndex = 0;

    for (let i = 0; i < words.length; i += (chunkSizeWords - overlapWords)) {
      const chunkWords = words.slice(i, i + chunkSizeWords);
      if (chunkWords.length === 0) break;

      const chunkContent = chunkWords.join(' ');
      const vector = LocalEmbeddingEngine.generateEmbedding(chunkContent);

      chunks.push({
        id: `chunk-${documentId}-${chunkIndex}`,
        documentId,
        chunkIndex,
        content: chunkContent,
        tokensCount: chunkWords.length,
        vector,
      });

      chunkIndex++;
    }

    return chunks;
  }

  /**
   * Performs vector similarity search over chunks
   */
  public static searchChunks(
    query: string,
    chunks: { chunk: DocumentChunk; documentTitle: string }[],
    topK = 3,
    minSimilarity = 0.5
  ): RAGSearchResult[] {
    const queryVector = LocalEmbeddingEngine.generateEmbedding(query);

    const scored = chunks.map(item => {
      const sim = LocalEmbeddingEngine.cosineSimilarity(queryVector, item.chunk.vector);
      return {
        chunk: item.chunk,
        documentTitle: item.documentTitle,
        similarityScore: sim,
        snippet: item.chunk.content.length > 150 ? item.chunk.content.substring(0, 150) + '...' : item.chunk.content,
      };
    });

    // Filter by minSimilarity and sort descending by score
    return scored
      .filter(item => item.similarityScore >= minSimilarity)
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, topK);
  }

  /**
   * Executes complete RAG pipeline locally
   */
  public static executePipeline(
    query: string,
    chunksWithTitles: { chunk: DocumentChunk; documentTitle: string }[],
    systemPrompt = 'You are a helpful AI assistant. Answer the user question based strictly on the provided context.'
  ): RAGPipelineRun {
    const startTime = performance.now();
    const retrievedChunks = this.searchChunks(query, chunksWithTitles, 3, 0.45);

    const contextText = retrievedChunks
      .map((rc, idx) => `[Source ${idx + 1}: ${rc.documentTitle}]\n${rc.chunk.content}`)
      .join('\n\n');

    const assembledPrompt = `System: ${systemPrompt}\n\nContext:\n${contextText || 'No relevant documentation found.'}\n\nUser Question: ${query}`;

    let generatedResponse = '';
    if (retrievedChunks.length > 0) {
      const topChunk = retrievedChunks[0];
      generatedResponse = `[LOCAL DEMO RAG RESPONSE]\nBased on document "${topChunk.documentTitle}", ${topChunk.chunk.content.substring(0, 200)}...\n\n(Retrieved ${retrievedChunks.length} relevant knowledge chunks with top similarity score of ${(topChunk.similarityScore * 100).toFixed(1)}%).`;
    } else {
      generatedResponse = `[LOCAL DEMO RAG RESPONSE]\nNo directly relevant context was found in the knowledge base for query: "${query}". Please check your knowledge base collections or lower the similarity threshold.`;
    }

    const endTime = performance.now();

    return {
      query,
      retrievedChunks,
      assembledPrompt,
      generatedResponse,
      latencyMs: Math.round(endTime - startTime + 12),
    };
  }
}
