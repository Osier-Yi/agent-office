export type AgentRuntimeStatus = "idle" | "running" | "disabled";

export interface AgentSummary {
  id: string;
  name: string;
  description: string;
  workspace_dir?: string;
  enabled: boolean;
}

export interface AgentStatus {
  status: AgentRuntimeStatus;
  running_task_count: number;
  last_run_at: string | null;
  last_finish_at: string | null;
}

export interface PendingApproval {
  request_id: string;
  session_id?: string;
  root_session_id?: string;
  owner_agent_id?: string;
  agent_id?: string;
  tool_name?: string;
  severity?: string;
  created_at?: number | string;
  timeout_seconds?: number;
  result_summary?: string;
}

export interface AgentApprovalSummary {
  count: number;
  firstRequestId?: string;
  firstToolName?: string;
  severity?: string;
  createdAt?: number;
  timeoutSeconds?: number;
}

export interface ChatSpec {
  id: string;
  name: string;
  session_id: string;
  user_id: string;
  channel: string;
  created_at: string;
  updated_at: string;
  status: string;
  source?: string;
}

export interface ChatMessage {
  role?: string;
  content?: unknown;
  [key: string]: unknown;
}

export interface ChatHistory {
  messages: ChatMessage[];
  status: string;
}

/** An agent merged with its live runtime status, ready for rendering. */
export interface AgentView extends AgentSummary {
  runtime: AgentStatus;
  /** Pending tool approvals for this agent, if QwenPaw exposes them. */
  approval?: AgentApprovalSummary;
  /** True when this agent failed to report status in the latest poll. */
  stale: boolean;
}
