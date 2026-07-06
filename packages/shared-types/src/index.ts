// ============================================================
// InsightX AI — Shared Type Definitions
// ============================================================

// ── Auth ─────────────────────────────────────────────────────

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "ANALYST" | "VIEWER";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  role: UserRole;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  organizationName: string;
}

// ── Organization ─────────────────────────────────────────────

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  plan: "FREE" | "STARTER" | "PROFESSIONAL" | "ENTERPRISE";
  createdAt: Date;
}

// ── Data Connectors ──────────────────────────────────────────

export type ConnectorType =
  | "POSTGRESQL"
  | "MYSQL"
  | "SQLSERVER"
  | "MONGODB"
  | "CSV"
  | "EXCEL"
  | "REST_API";

export type ConnectorStatus = "CONNECTED" | "DISCONNECTED" | "ERROR" | "SYNCING";

export interface DataConnector {
  id: string;
  name: string;
  type: ConnectorType;
  status: ConnectorStatus;
  lastSyncAt: Date | null;
  organizationId: string;
  config: ConnectorConfig;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConnectorConfig {
  host?: string;
  port?: number;
  database?: string;
  username?: string;
  ssl?: boolean;
  url?: string;
  filePath?: string;
}

// ── KPIs & Metrics ───────────────────────────────────────────

export type MetricTrend = "UP" | "DOWN" | "STABLE";

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  changePercent: number;
  trend: MetricTrend;
  unit: string;
  period: string;
}

export interface TimeSeriesDataPoint {
  timestamp: string;
  value: number;
  label?: string;
}

export interface ChartDataSeries {
  id: string;
  name: string;
  color?: string;
  data: TimeSeriesDataPoint[];
}

// ── AI / NL Query ────────────────────────────────────────────

export interface NLQueryRequest {
  question: string;
  connectorId?: string;
  sessionId?: string;
}

export interface NLQueryResponse {
  sql: string;
  explanation: string;
  chartType: "bar" | "line" | "pie" | "scatter" | "table";
  data: Record<string, unknown>[];
  columns: string[];
  sessionId: string;
}

// ── Predictions ──────────────────────────────────────────────

export type ForecastModel = "PROPHET" | "XGBOOST" | "ARIMA" | "LINEAR";

export interface ForecastRequest {
  metric: string;
  connectorId: string;
  horizon: number;
  model: ForecastModel;
}

export interface ForecastDataPoint {
  ds: string;
  yhat: number;
  yhat_lower: number;
  yhat_upper: number;
}

export interface ForecastResult {
  model: ForecastModel;
  metric: string;
  forecast: ForecastDataPoint[];
  accuracy: number;
  generatedAt: string;
}

// ── Anomalies ────────────────────────────────────────────────

export type AnomalySeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type AnomalyCategory =
  | "REVENUE"
  | "FRAUD"
  | "INVENTORY"
  | "NETWORK"
  | "CUSTOMER";

export interface Anomaly {
  id: string;
  category: AnomalyCategory;
  severity: AnomalySeverity;
  description: string;
  metric: string;
  detectedAt: Date;
  value: number;
  expectedValue: number;
  deviation: number;
  resolved: boolean;
}

// ── Reports ──────────────────────────────────────────────────

export type ReportType = "EXECUTIVE" | "MONTHLY" | "QUARTERLY" | "CUSTOM";
export type ReportFormat = "PDF" | "PPTX" | "EMAIL";
export type ReportStatus = "PENDING" | "GENERATING" | "DONE" | "FAILED";

export interface Report {
  id: string;
  title: string;
  type: ReportType;
  format: ReportFormat;
  status: ReportStatus;
  fileUrl: string | null;
  generatedAt: Date | null;
  organizationId: string;
}

// ── API Responses ────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  statusCode: number;
  message: string;
  errors?: Record<string, string[]>;
  timestamp: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedRequest {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

// ── WebSocket Events ─────────────────────────────────────────

export type WsEventType =
  | "ANOMALY_DETECTED"
  | "SYNC_COMPLETE"
  | "SYNC_PROGRESS"
  | "NL_QUERY_CHUNK"
  | "REPORT_READY"
  | "ALERT_TRIGGERED";

export interface WsEvent<T = unknown> {
  type: WsEventType;
  payload: T;
  timestamp: string;
}

// ── Dashboard ────────────────────────────────────────────────

export interface DashboardSummary {
  kpis: KPIMetric[];
  recentAnomalies: Anomaly[];
  connectorStatuses: { connectorId: string; status: ConnectorStatus }[];
}
