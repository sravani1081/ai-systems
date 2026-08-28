// Domain Data Model for AIEngine Systems Platform

export type ModelType = 
  | 'text-classification'
  | 'sentiment-analysis'
  | 'intent-detection'
  | 'spam-filter'
  | 'code-vulnerability'
  | 'regression'
  | 'recommendation'
  | 'anomaly-detection'
  | 'rag-generator';

export type ModelFramework = 'PyTorch' | 'TensorFlow' | 'ONNX' | 'Scikit-Learn' | 'XGBoost' | 'HuggingFace' | 'NativeSim';

export type ModelStatus = 'Draft' | 'Training' | 'Ready' | 'Deployed' | 'Archived' | 'Failed';

export interface Hyperparameters {
  learningRate: number;
  batchSize: number;
  epochs: number;
  optimizer: 'adam' | 'adamw' | 'sgd' | 'rmsprop';
  weightDecay?: number;
  dropout?: number;
  maxSeqLength?: number;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc?: number;
  mae?: number;
  mse?: number;
  rmse?: number;
  logLoss?: number;
  latencyMs: number;
  throughputRps: number;
}

export interface ConfusionMatrix {
  labels: string[];
  matrix: number[][]; // rows: actual, cols: predicted
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface ModelVersion {
  id: string;
  modelId: string;
  version: string;
  description: string;
  framework: ModelFramework;
  sizeMb: number;
  parametersCount: string;
  metrics: ModelMetrics;
  hyperparameters: Hyperparameters;
  confusionMatrix?: ConfusionMatrix;
  featureImportances?: FeatureImportance[];
  datasetId: string;
  datasetVersion: string;
  status: ModelStatus;
  createdAt: string;
  createdById: string;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  type: ModelType;
  ownerId: string;
  ownerName: string;
  currentVersion: string;
  versions: ModelVersion[];
  tags: string[];
  status: ModelStatus;
  deploymentEndpointId?: string;
  createdAt: string;
  updatedAt: string;
}

// Datasets
export interface FeatureStats {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'categorical';
  missingPercentage: number;
  uniqueValues: number;
  min?: number;
  max?: number;
  mean?: number;
  median?: number;
  stdDev?: number;
}

export interface DataQuality {
  completeness: number; // percentage
  uniqueness: number;
  validity: number;
  consistency: number;
  overallScore: number;
}

export interface DataRecord {
  id: string;
  datasetId: string;
  features: Record<string, string | number | boolean | null>;
  label?: string | number;
  split: 'train' | 'validation' | 'test';
}

export interface DatasetVersion {
  id: string;
  datasetId: string;
  version: string;
  recordsCount: number;
  sizeMb: number;
  splitRatio: { train: number; validation: number; test: number };
  featureStats: FeatureStats[];
  quality: DataQuality;
  createdAt: string;
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  type: 'structured' | 'unstructured' | 'text' | 'tabular';
  totalRecords: number;
  currentVersion: string;
  versions: DatasetVersion[];
  tags: string[];
  ownerName: string;
  createdAt: string;
  updatedAt: string;
}

// Data Pipelines
export interface PipelineNode {
  id: string;
  type: 'source' | 'validation' | 'cleaning' | 'transformation' | 'feature-engineering' | 'split' | 'export';
  label: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

export interface PipelineConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
}

export interface PipelineRunStep {
  nodeId: string;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  durationMs: number;
  rowsProcessed: number;
  logs: string[];
}

export interface PipelineRun {
  id: string;
  pipelineId: string;
  status: 'running' | 'completed' | 'failed';
  startedAt: string;
  finishedAt?: string;
  durationMs?: number;
  steps: PipelineRunStep[];
  outputDatasetVersion?: string;
}

export interface DataPipeline {
  id: string;
  name: string;
  description: string;
  nodes: PipelineNode[];
  connections: PipelineConnection[];
  lastRunStatus?: 'completed' | 'failed' | 'running';
  lastRunAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Experiments
export interface ExperimentRun {
  id: string;
  experimentId: string;
  runNumber: number;
  name: string;
  modelId: string;
  modelVersion: string;
  datasetId: string;
  parameters: Record<string, number | string | boolean>;
  metrics: ModelMetrics;
  status: 'queued' | 'running' | 'completed' | 'failed';
  durationSeconds: number;
  createdAt: string;
}

export interface Experiment {
  id: string;
  name: string;
  description: string;
  projectId: string;
  runs: ExperimentRun[];
  bestRunId?: string;
  createdAt: string;
  updatedAt: string;
}

// Training Simulator
export interface TrainingEpoch {
  epoch: number;
  loss: number;
  accuracy: number;
  valLoss: number;
  valAccuracy: number;
  durationMs: number;
}

export interface TrainingSimJob {
  id: string;
  modelName: string;
  modelType: ModelType;
  datasetName: string;
  hyperparameters: Hyperparameters;
  currentEpoch: number;
  totalEpochs: number;
  status: 'idle' | 'training' | 'completed' | 'paused' | 'failed';
  history: TrainingEpoch[];
  startedAt?: string;
  completedAt?: string;
}

// Model Evaluation
export interface EvaluationSlice {
  sliceName: string;
  sampleCount: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
}

export interface EvaluationReport {
  id: string;
  modelId: string;
  modelVersion: string;
  datasetId: string;
  datasetVersion: string;
  overallMetrics: ModelMetrics;
  confusionMatrix: ConfusionMatrix;
  slices: EvaluationSlice[];
  rocCurveData: { fpr: number; tpr: number }[];
  evaluatedAt: string;
  evaluatedBy: string;
}

// Prompts & Prompt Playground
export interface PromptVersion {
  id: string;
  promptId: string;
  version: string;
  systemPrompt: string;
  userTemplate: string;
  variables: string[];
  temperature: number;
  topP: number;
  maxTokens: number;
  performanceScore?: number;
  createdAt: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  category: 'classification' | 'summarization' | 'rag' | 'agent-system' | 'guardrail' | 'extraction';
  currentVersion: string;
  versions: PromptVersion[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// AI Agents
export interface AgentTool {
  id: string;
  name: string;
  description: string;
  category: 'calculator' | 'search' | 'database' | 'file-reader' | 'code-sandbox' | 'text-analyzer' | 'weather';
  parametersSchema: Record<string, string>;
  isSimulated: true;
}

export interface AgentExecutionStep {
  stepNumber: number;
  type: 'planning' | 'tool-call' | 'retrieval' | 'guardrail-check' | 'final-response';
  title: string;
  details: string;
  durationMs: number;
  toolInput?: any;
  toolOutput?: any;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  modelId: string;
  systemInstructions: string;
  tools: AgentTool[];
  memoryType: 'short-term' | 'buffer-window' | 'vector-backed';
  guardrailIds: string[];
  status: 'Draft' | 'Testing' | 'Active' | 'Paused' | 'Archived';
  version: string;
  executionCount: number;
  createdAt: string;
  updatedAt: string;
}

// AI Workflows
export type WorkflowNodeType = 
  | 'trigger'
  | 'model'
  | 'prompt'
  | 'agent'
  | 'tool'
  | 'rag'
  | 'condition'
  | 'router'
  | 'guardrail'
  | 'human-approval'
  | 'output';

export interface WorkflowNode {
  id: string;
  type: WorkflowNodeType;
  label: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

export interface WorkflowConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  conditionLabel?: string;
}

export interface WorkflowRunStep {
  nodeId: string;
  nodeType: WorkflowNodeType;
  nodeLabel: string;
  input: any;
  output: any;
  status: 'success' | 'failed' | 'skipped';
  durationMs: number;
}

export interface WorkflowRun {
  id: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed';
  startedAt: string;
  finishedAt?: string;
  totalDurationMs?: number;
  steps: WorkflowRunStep[];
}

export interface AIWorkflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  status: 'Active' | 'Draft' | 'Paused';
  runsCount: number;
  createdAt: string;
  updatedAt: string;
}

// Knowledge Base & RAG & Vector Store
export interface DocumentChunk {
  id: string;
  documentId: string;
  chunkIndex: number;
  content: string;
  tokensCount: number;
  vector: number[];
}

export interface KnowledgeDocument {
  id: string;
  collectionId: string;
  title: string;
  category: string;
  fileSizeKb: number;
  chunkCount: number;
  content: string;
  tags: string[];
  createdAt: string;
}

export interface KnowledgeCollection {
  id: string;
  name: string;
  description: string;
  documentCount: number;
  totalChunks: number;
  createdAt: string;
}

export interface RAGSearchQuery {
  query: string;
  topK: number;
  minSimilarity: number;
  collectionId?: string;
}

export interface RAGSearchResult {
  chunk: DocumentChunk;
  documentTitle: string;
  similarityScore: number;
  snippet: string;
}

export interface RAGPipelineRun {
  query: string;
  retrievedChunks: RAGSearchResult[];
  assembledPrompt: string;
  generatedResponse: string;
  latencyMs: number;
}

// Deployments & Endpoints
export type DeploymentStatus = 'Pending' | 'Building' | 'Deploying' | 'Healthy' | 'Failed' | 'Rolling Back';

export interface DeploymentEndpoint {
  id: string;
  name: string;
  modelId: string;
  modelVersion: string;
  environment: 'production' | 'staging' | 'development';
  path: string; // e.g. /demo/models/sentiment/predict
  status: DeploymentStatus;
  replicas: number;
  targetCpuPct: number;
  targetMemoryMb: number;
  avgLatencyMs: number;
  requestsCount: number;
  errorRatePct: number;
  deployedAt: string;
}

export type InferenceResult = InferenceRequest;

export interface InferenceRequest {
  id: string;
  endpointId: string;
  modelId: string;
  modelVersion: string;
  input: any;
  output: any;
  confidence: number;
  latencyMs: number;
  timestamp: string;
  status: '200 OK' | '400 Bad Request' | '422 Guardrail Violation' | '500 Internal Error';
  guardrailPassed: boolean;
}

// Observability: Monitoring, Logs, Traces, Alerts
export interface LogEntry {
  id: string;
  timestamp: string;
  severity: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  modelId?: string;
  endpointId?: string;
  requestId?: string;
  traceId?: string;
  message: string;
  context?: Record<string, any>;
}

export interface TraceSpan {
  id: string;
  traceId: string;
  name: string;
  component: 'router' | 'prompt-eval' | 'model-inference' | 'vector-search' | 'guardrail' | 'tool-execution';
  durationMs: number;
  status: 'ok' | 'error';
  inputData: any;
  outputData: any;
  startedAt: string;
}

export interface AITrace {
  id: string;
  requestId: string;
  modelId: string;
  totalDurationMs: number;
  timestamp: string;
  status: 'completed' | 'failed';
  spans: TraceSpan[];
}

export interface AlertRule {
  id: string;
  name: string;
  metric: 'latency_p95' | 'error_rate' | 'accuracy_drop' | 'data_drift' | 'guardrail_violations' | 'request_volume';
  condition: '>' | '<' | '>=';
  threshold: number;
  durationWindow: string; // e.g. 5m
  status: 'active' | 'triggered' | 'disabled';
  lastTriggeredAt?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface AlertEvent {
  id: string;
  ruleId: string;
  ruleName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  currentValue: number;
  threshold: number;
  triggeredAt: string;
  resolved: boolean;
}

// AI Safety, Guardrails & Security
export interface GuardrailRule {
  id: string;
  name: string;
  type: 'pii-detection' | 'prompt-injection' | 'toxicity-filter' | 'length-limit' | 'forbidden-topics' | 'json-validator';
  action: 'block' | 'flag' | 'mask';
  config: Record<string, any>;
  enabled: boolean;
}

export interface SafetyEvent {
  id: string;
  timestamp: string;
  source: 'input-guardrail' | 'output-guardrail' | 'security-scanner';
  category: 'PII' | 'Prompt Injection' | 'Toxic Content' | 'Schema Mismatch' | 'Forbidden Topic';
  inputSnippet: string;
  ruleTriggered: string;
  actionTaken: 'Blocked' | 'Flagged' | 'Masked';
  severity: 'low' | 'medium' | 'high';
}

// A/B Testing & Feature Flags
export interface ExperimentVariant {
  id: string;
  name: string; // Variant A, Variant B
  modelVersion: string;
  promptVersion?: string;
  trafficPercentage: number;
  requestsCount: number;
  avgLatencyMs: number;
  accuracyScore: number;
  userSatisfactionScore: number;
}

export interface ABTestExperiment {
  id: string;
  name: string;
  description: string;
  modelId: string;
  status: 'draft' | 'running' | 'concluded';
  variants: ExperimentVariant[];
  winnerVariantId?: string;
  startedAt?: string;
  endedAt?: string;
}

export interface FeatureFlag {
  id: string;
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  rolloutPercentage: number;
  targetEnvironments: ('production' | 'staging' | 'development')[];
  createdAt: string;
}

// Cost & Usage Analytics
export interface CostRecord {
  id: string;
  date: string;
  modelId: string;
  modelName: string;
  requestsCount: number;
  tokenCount: number;
  computeHours: number;
  estimatedCostUsd: number;
}

export interface UsageRecord {
  date: string;
  requests: number;
  tokens: number;
  p95LatencyMs: number;
  errorRatePct: number;
}

// AI Projects & Teams
export interface AIProject {
  id: string;
  name: string;
  slug: string;
  description: string;
  modelsCount: number;
  datasetsCount: number;
  agentsCount: number;
  deploymentsCount: number;
  teamMembersCount: number;
  createdAt: string;
}

export type TeamRole = 'Administrator' | 'ML Engineer' | 'AI Engineer' | 'Data Scientist' | 'Developer' | 'SRE' | 'Security Engineer' | 'Viewer';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  avatarUrl: string;
  status: 'Active' | 'Invited';
  joinedAt: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  userName: string;
  userRole: string;
  action: string; // e.g. "Model version created", "Deployment triggered"
  resourceType: string;
  resourceId: string;
  details: string;
}

export interface SystemHealth {
  status: 'Healthy' | 'Degraded' | 'Critical';
  uptimePercentage: number;
  activeModels: number;
  runningExperiments: number;
  datasetHealthPct: number;
  avgLatencyMs: number;
  throughputRps: number;
  errorRatePct: number;
  simulatedCostUsd: number;
  activeAgents: number;
  safetyScorePct: number;
}
