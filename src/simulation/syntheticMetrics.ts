// Synthetic Observability & Drift Monitoring Generator
import { LogEntry, TraceSpan, AITrace } from '../types';

export class LocalSyntheticMetrics {
  /**
   * Generates time series points for monitoring dashboard charts
   */
  public static generateMonitoringTimeSeries(hours = 24) {
    const data = [];
    const now = new Date();

    for (let i = hours; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 3600 * 1000);
      const timeLabel = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // Base metrics with organic variance and occasional spikes
      const spike = Math.random() > 0.85 ? 1.8 : 1.0;
      const latencyP50 = Math.round((45 + Math.sin(i * 0.4) * 12) * spike);
      const latencyP95 = Math.round((latencyP50 * 2.4 + Math.cos(i * 0.3) * 20) * spike);
      const latencyP99 = Math.round(latencyP95 * 1.6 + 45);

      const throughputRps = Math.round(180 + Math.sin(i * 0.5) * 60 + Math.random() * 20);
      const errorRatePct = Number((Math.max(0.1, 0.4 + Math.sin(i * 0.8) * 0.35 + (spike > 1 ? 2.1 : 0))).toFixed(2));
      const modelDriftKsl = Number((0.02 + (hours - i) * 0.003 + Math.random() * 0.01).toFixed(3));
      const dataDriftPsi = Number((0.04 + (hours - i) * 0.004 + Math.random() * 0.015).toFixed(3));
      const accuracyPct = Number((98.5 - modelDriftKsl * 20 - Math.random() * 0.5).toFixed(1));

      data.push({
        timestamp: timeLabel,
        latencyP50,
        latencyP95,
        latencyP99,
        throughputRps,
        errorRatePct,
        modelDriftKsl,
        dataDriftPsi,
        accuracyPct,
      });
    }

    return data;
  }

  /**
   * Generates 50 synthetic system execution logs
   */
  public static generateLogs(): LogEntry[] {
    const severities: LogEntry['severity'][] = ['INFO', 'INFO', 'INFO', 'WARN', 'ERROR'];
    const components = ['InferenceRouter', 'GuardrailScanner', 'VectorStore', 'AgentPlanner', 'RAGSynthesizer'];

    const logs: LogEntry[] = [];
    const now = new Date();

    for (let i = 0; i < 40; i++) {
      const timestamp = new Date(now.getTime() - i * 180 * 1000).toISOString();
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const comp = components[Math.floor(Math.random() * components.length)];
      const reqId = 'req-' + Math.random().toString(36).substr(2, 7);

      let message = `[${comp}] Processed request ${reqId} successfully. Latency: ${Math.floor(25 + Math.random() * 80)}ms.`;
      if (severity === 'WARN') {
        message = `[${comp}] Latency P95 threshold exceeded for endpoint /demo/models/intent. Latency: ${Math.floor(350 + Math.random() * 200)}ms.`;
      } else if (severity === 'ERROR') {
        message = `[${comp}] Guardrail policy violation triggered: Sensitive PII pattern detected in payload ${reqId}. Request sanitized.`;
      }

      logs.push({
        id: `log-${i}`,
        timestamp,
        severity,
        modelId: 'mod-' + (i % 4 + 1),
        endpointId: 'ep-' + (i % 3 + 1),
        requestId: reqId,
        traceId: 'tr-' + Math.random().toString(36).substr(2, 8),
        message,
        context: { component: comp, memoryUsageMb: Math.floor(120 + Math.random() * 60) },
      });
    }

    return logs;
  }

  /**
   * Generates synthetic execution traces with waterfall spans
   */
  public static generateTraces(): AITrace[] {
    const traces: AITrace[] = [];
    const now = new Date();

    for (let t = 0; t < 10; t++) {
      const traceId = 'trace-' + Math.random().toString(36).substr(2, 8);
      const reqId = 'req-' + Math.random().toString(36).substr(2, 7);
      const timestamp = new Date(now.getTime() - t * 450 * 1000).toISOString();

      const spans: TraceSpan[] = [
        {
          id: `span-${t}-1`,
          traceId,
          name: 'HTTP Request Ingress & Auth Validation',
          component: 'router',
          durationMs: 4,
          status: 'ok',
          inputData: { path: '/demo/models/rag/query', method: 'POST' },
          outputData: { status: 200, user: 'demo-user' },
          startedAt: timestamp,
        },
        {
          id: `span-${t}-2`,
          traceId,
          name: 'Input Guardrail PII & Injection Scan',
          component: 'guardrail',
          durationMs: 12,
          status: 'ok',
          inputData: { rawPromptLength: 142 },
          outputData: { passed: true, action: 'Allowed' },
          startedAt: timestamp,
        },
        {
          id: `span-${t}-3`,
          traceId,
          name: 'Vector Database Cosine Similarity Search',
          component: 'vector-search',
          durationMs: 38,
          status: 'ok',
          inputData: { queryVectorDimensions: 64, topK: 3 },
          outputData: { retrievedChunksCount: 3, topScore: 0.94 },
          startedAt: timestamp,
        },
        {
          id: `span-${t}-4`,
          traceId,
          name: 'Local Response Synthesis & Context Assembly',
          component: 'model-inference',
          durationMs: 65,
          status: 'ok',
          inputData: { model: 'Enterprise RAG Assistant' },
          outputData: { tokensGenerated: 184, confidence: 0.95 },
          startedAt: timestamp,
        },
      ];

      const totalDurationMs = spans.reduce((sum, s) => sum + s.durationMs, 0);

      traces.push({
        id: traceId,
        requestId: reqId,
        modelId: 'mod-rag-1',
        totalDurationMs,
        timestamp,
        status: 'completed',
        spans,
      });
    }

    return traces;
  }
}
