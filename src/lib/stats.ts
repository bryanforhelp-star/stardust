import { THREADS } from "@/lib/fixtures/inbox";
import { CONTRACTS, INVOICES } from "@/lib/fixtures/deals";

export type PipelineStats = {
  totalSent: number;
  replied: number;
  interested: number;
  replyRate: number;
  warmRate: number;
  avgTimeToReply: string;
};

export function pipelineStats(): PipelineStats {
  const totalSent = THREADS.length;
  const replied = THREADS.filter((t) => t.intent !== "pending").length;
  const interested = THREADS.filter(
    (t) => t.intent === "interested" || t.intent === "rate-curious",
  ).length;
  const replyRate = totalSent === 0 ? 0 : Math.round((replied / totalSent) * 100);
  const warmRate = totalSent === 0 ? 0 : Math.round((interested / totalSent) * 100);
  return { totalSent, replied, interested, replyRate, warmRate, avgTimeToReply: "37h" };
}

export type NeedsAction = {
  flaggedContracts: number;
  highSeverityFlags: number;
  overdueInvoices: number;
  warmThreads: number;
};

export function needsAction(): NeedsAction {
  const flaggedContracts = CONTRACTS.filter((c) => c.flags.length > 0).length;
  const highSeverityFlags = CONTRACTS.reduce(
    (a, c) => a + c.flags.filter((f) => f.severity === "high").length,
    0,
  );
  const overdueInvoices = INVOICES.filter((i) => i.status === "overdue").length;
  const warmThreads = THREADS.filter(
    (t) => t.intent === "interested" || t.intent === "rate-curious",
  ).length;
  return { flaggedContracts, highSeverityFlags, overdueInvoices, warmThreads };
}
