export interface ToolRequest {
  id: string;
  name: string;
  readOnly: boolean;
}

export interface BatchPlan {
  round: number;
  parallel: ToolRequest[];
  serial: ToolRequest[];
}

export function scheduleToolBatch(calls: ToolRequest[], maxConcurrency = 8): BatchPlan {
  const parallel = calls.filter((c) => c.readOnly).slice(0, maxConcurrency);
  const serial = calls.filter((c) => !c.readOnly || !parallel.includes(c));
  return { round: 1, parallel, serial };
}
