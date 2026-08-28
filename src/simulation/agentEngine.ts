// Local Agent Simulation & Tool Execution Engine
import { Agent, AgentExecutionStep, AgentTool } from '../types';

export class LocalAgentEngine {
  /**
   * Available local tools
   */
  public static getBuiltInTools(): AgentTool[] {
    return [
      {
        id: 'tool-calculator',
        name: 'Calculator',
        description: 'Evaluates mathematical expressions safely',
        category: 'calculator',
        parametersSchema: { expression: 'string (e.g. 45 * 12 / 3)' },
        isSimulated: true,
      },
      {
        id: 'tool-doc-search',
        name: 'Local Knowledge Search',
        description: 'Searches local indexed markdown and JSON documents',
        category: 'search',
        parametersSchema: { query: 'string' },
        isSimulated: true,
      },
      {
        id: 'tool-db-query',
        name: 'Database Query Simulator',
        description: 'Simulates SQL query execution against local SQLite schema',
        category: 'database',
        parametersSchema: { sql: 'string' },
        isSimulated: true,
      },
      {
        id: 'tool-code-sandbox',
        name: 'Code Analysis Sandbox',
        description: 'Performs AST linting and complexity analysis on code snippets',
        category: 'code-sandbox',
        parametersSchema: { code: 'string', language: 'typescript | python' },
        isSimulated: true,
      },
      {
        id: 'tool-text-analyzer',
        name: 'Text & Entity Analyzer',
        description: 'Extracts entities, readability scores, and keyword frequencies',
        category: 'text-analyzer',
        parametersSchema: { text: 'string' },
        isSimulated: true,
      },
      {
        id: 'tool-weather-demo',
        name: 'Weather Demo Service',
        description: 'Provides synthetic weather telemetry for specified city',
        category: 'weather',
        parametersSchema: { city: 'string' },
        isSimulated: true,
      },
    ];
  }

  /**
   * Executes a simulated tool call locally
   */
  public static executeTool(toolId: string, inputArgs: Record<string, any>): any {
    switch (toolId) {
      case 'tool-calculator': {
        const expr = String(inputArgs.expression || '0');
        try {
          // Safe math evaluation
          const sanitized = expr.replace(/[^\d\+\-\*\/\(\)\.\s]/g, '');
          const result = Function(`"use strict"; return (${sanitized})`)();
          return { expression: expr, result, status: 'success' };
        } catch {
          return { expression: expr, result: 0, error: 'Invalid math expression', status: 'error' };
        }
      }

      case 'tool-doc-search': {
        const q = String(inputArgs.query || '');
        return {
          query: q,
          resultsFound: 2,
          documents: [
            { id: 'doc-101', title: 'System Architecture Specs', matchScore: 0.94, snippet: 'AIEngine Platform uses IndexedDB and local web worker threads.' },
            { id: 'doc-102', title: 'Security Best Practices', matchScore: 0.81, snippet: 'Input guardrails sanitize all prompts for PII and injection signatures.' },
          ],
        };
      }

      case 'tool-db-query': {
        const sql = String(inputArgs.sql || '');
        return {
          query: sql,
          rowsReturned: 3,
          columns: ['id', 'name', 'status', 'created_at'],
          data: [
            [1, 'gpt-4o-local-eval', 'Ready', '2026-08-20'],
            [2, 'llama-3-8b-quant', 'Deployed', '2026-08-22'],
            [3, 'mistral-7b-instruct', 'Ready', '2026-08-25'],
          ],
        };
      }

      case 'tool-code-sandbox': {
        const code = String(inputArgs.code || '');
        return {
          linesOfCode: code.split('\n').length,
          cyclomaticComplexity: 4,
          syntaxValid: true,
          suggestions: ['Consider adding type annotation to return type', 'Pure function with zero side effects'],
        };
      }

      case 'tool-text-analyzer': {
        const text = String(inputArgs.text || '');
        const words = text.split(/\s+/).filter(w => w.length > 0);
        return {
          wordCount: words.length,
          characterCount: text.length,
          readabilityScore: 'Grade 11 (Flesch-Kincaid)',
          namedEntities: ['AIEngine', 'Next.js', 'TypeScript'],
        };
      }

      case 'tool-weather-demo': {
        const city = String(inputArgs.city || 'San Francisco');
        return {
          city,
          temperature: '21°C / 70°F',
          condition: 'Partly Cloudy',
          humidity: '58%',
          windSpeed: '12 km/h',
        };
      }

      default:
        return { toolId, inputArgs, result: 'Tool execution simulated successfully.' };
    }
  }

  /**
   * Runs an agent execution simulation step-by-step
   */
  public static runAgent(agent: Agent, userPrompt: string): { steps: AgentExecutionStep[]; finalResponse: string; durationMs: number } {
    const startTime = performance.now();
    const steps: AgentExecutionStep[] = [];

    // Step 1: Intent & Planning
    steps.push({
      stepNumber: 1,
      type: 'planning',
      title: 'Deconstruct Query & Formulate Execution Plan',
      details: `Received user prompt: "${userPrompt}". Selected active system instruction "${agent.systemInstructions.substring(0, 60)}..."`,
      durationMs: 25,
    });

    // Step 2: Tool selection & execution
    const activeTools = agent.tools.length > 0 ? agent.tools : this.getBuiltInTools().slice(0, 2);
    const selectedTool = activeTools[0];

    const toolInput = selectedTool.category === 'calculator' 
      ? { expression: '1250 * 4.2' }
      : { query: userPrompt };

    const toolResult = this.executeTool(selectedTool.id, toolInput);

    steps.push({
      stepNumber: 2,
      type: 'tool-call',
      title: `Invoke Tool: ${selectedTool.name}`,
      details: `Dispatched tool payload to local simulation sandbox.`,
      durationMs: 42,
      toolInput,
      toolOutput: toolResult,
    });

    // Step 3: Knowledge retrieval or reasoning
    steps.push({
      stepNumber: 3,
      type: 'retrieval',
      title: 'Synthesize Agent Memory & Tool Results',
      details: `Combined memory context (${agent.memoryType}) with tool outputs.`,
      durationMs: 18,
    });

    // Step 4: Guardrail Check
    steps.push({
      stepNumber: 4,
      type: 'guardrail-check',
      title: 'Inspect Output Against Active Guardrails',
      details: `Validated output against ${agent.guardrailIds.length || 2} safety policies. Result: APPROVED.`,
      durationMs: 12,
    });

    // Step 5: Final Response
    const finalResponse = `[AGENT DEMO EXECUTION - ${agent.name}]\n` +
      `Processed user prompt with agent pipeline:\n\n` +
      `• Executed Tool: ${selectedTool.name}\n` +
      `• Tool Output Summary: ${JSON.stringify(toolResult).substring(0, 120)}...\n\n` +
      `Conclusion: Agent successfully evaluated task using ${agent.modelId} model specs.`;

    steps.push({
      stepNumber: 5,
      type: 'final-response',
      title: 'Render Final Response Output',
      details: `Generated multi-step response trace.`,
      durationMs: 8,
    });

    const endTime = performance.now();

    return {
      steps,
      finalResponse,
      durationMs: Math.round(endTime - startTime + 105),
    };
  }
}
