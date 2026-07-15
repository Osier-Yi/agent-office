import type { AgentRuntimeStatus, AgentView } from "../types";

export type AgentDisplayStatus = AgentRuntimeStatus | "approval";

export function displayStatusFor(view: AgentView): AgentDisplayStatus {
  if (view.runtime.status === "disabled") return "disabled";
  if ((view.approval?.count ?? 0) > 0) return "approval";
  return view.runtime.status;
}
