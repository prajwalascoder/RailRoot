import type { ModuleId } from "@/config/modules";

export const chartPoints = [
  { time: "00:00", events: 260, retries: 22 },
  { time: "02:00", events: 330, retries: 28 },
  { time: "04:00", events: 285, retries: 19 },
  { time: "06:00", events: 415, retries: 31 },
  { time: "08:00", events: 590, retries: 38 },
  { time: "10:00", events: 484, retries: 27 },
  { time: "12:00", events: 705, retries: 64 },
  { time: "14:00", events: 643, retries: 51 },
  { time: "16:00", events: 824, retries: 70 },
  { time: "18:00", events: 702, retries: 42 },
  { time: "20:00", events: 918, retries: 37 },
  { time: "22:00", events: 795, retries: 34 },
];

type Tone = "success" | "warning" | "error" | "accent";
type Activity = { name: string; source: string; status: string; time: string; tone: Tone };
export type DemoView = { title: string; description: string; metrics: { label: string; value: string }[]; activity: Activity[] };
export type DemoId = "overview" | ModuleId | "observability" | "ai";

export const demo: Record<DemoId, DemoView> = {
  overview: {
    title: "Overview", description: "A snapshot of activity across your infrastructure.",
    metrics: [{ label: "Events processed", value: "24,892" }, { label: "Jobs executed", value: "1,406" }, { label: "Queue depth", value: "128" }, { label: "Delivery success", value: "99.42%" }],
    activity: [
      { name: "invoice.paid", source: "Webhooks", status: "Delivered", time: "14:32:08", tone: "success" },
      { name: "generate-invoice", source: "Jobs", status: "Completed", time: "14:31:52", tone: "success" },
      { name: "billing.events", source: "Queues", status: "Retrying", time: "14:31:18", tone: "warning" },
      { name: "billing-db", source: "Backups", status: "Verified", time: "14:30:49", tone: "success" },
    ],
  },
  webhooks: {
    title: "Webhooks", description: "Inspect example webhook deliveries, payloads and replay attempts.",
    metrics: [{ label: "Events received", value: "8,024" }, { label: "Delivered", value: "7,981" }, { label: "Retries", value: "43" }],
    activity: [
      { name: "invoice.paid", source: "/billing-events", status: "200 OK", time: "14:32:08", tone: "success" },
      { name: "subscription.updated", source: "/subscriptions", status: "503 Retry", time: "14:30:41", tone: "warning" },
      { name: "order.created", source: "/orders", status: "Replayed", time: "14:26:59", tone: "accent" },
    ],
  },
  jobs: {
    title: "Jobs & Scheduling", description: "Follow a simulated execution history for scheduled and background work.",
    metrics: [{ label: "Executed", value: "1,406" }, { label: "Scheduled", value: "16" }, { label: "Retrying", value: "3" }],
    activity: [
      { name: "generate-invoice", source: "Billing worker", status: "Completed", time: "14:31:52", tone: "success" },
      { name: "reconcile-ledger", source: "Daily schedule", status: "Queued", time: "14:28:10", tone: "accent" },
      { name: "sync-catalog", source: "Catalog worker", status: "Retrying", time: "14:18:14", tone: "warning" },
    ],
  },
  queues: {
    title: "Queues", description: "Inspect simulated queue depth, worker activity and dead-letter events.",
    metrics: [{ label: "Queue depth", value: "128" }, { label: "Active workers", value: "12" }, { label: "Dead letters", value: "4" }],
    activity: [
      { name: "billing.events", source: "24 messages", status: "Retrying", time: "14:31:18", tone: "warning" },
      { name: "search.index", source: "6 messages", status: "Processing", time: "14:30:22", tone: "accent" },
      { name: "exports.failed", source: "4 messages", status: "Dead letter", time: "14:26:48", tone: "error" },
    ],
  },
  notifications: {
    title: "Notifications", description: "Trace example deliveries across email, SMS, push and in-app channels.",
    metrics: [{ label: "Messages sent", value: "2,412" }, { label: "Delivered", value: "2,381" }, { label: "Deferred", value: "31" }],
    activity: [
      { name: "invoice-ready", source: "Email", status: "Delivered", time: "14:31:22", tone: "success" },
      { name: "login-alert", source: "SMS", status: "Deferred", time: "14:27:43", tone: "warning" },
      { name: "report-ready", source: "In-app", status: "Delivered", time: "14:24:12", tone: "success" },
    ],
  },
  "api-testing": {
    title: "API Testing", description: "Review example contract checks and response validation runs.",
    metrics: [{ label: "Checks run", value: "186" }, { label: "Passed", value: "183" }, { label: "Failed", value: "3" }],
    activity: [
      { name: "GET /v1/orders", source: "Schema", status: "Passed", time: "14:29:40", tone: "success" },
      { name: "POST /v1/refunds", source: "Contract", status: "Failed", time: "14:27:16", tone: "error" },
      { name: "GET /v1/customers", source: "Regression", status: "Passed", time: "14:21:15", tone: "success" },
    ],
  },
  backups: {
    title: "Database Backups", description: "Explore example backup history and restore verification.",
    metrics: [{ label: "Snapshots", value: "24" }, { label: "Restores verified", value: "8" }, { label: "Retention", value: "30 days" }],
    activity: [
      { name: "billing-db", source: "Restore check", status: "Verified", time: "14:30:49", tone: "success" },
      { name: "accounts-db", source: "Scheduled backup", status: "Completed", time: "13:00:09", tone: "success" },
      { name: "events-db", source: "Restore check", status: "Queued", time: "12:43:01", tone: "accent" },
    ],
  },
  observability: {
    title: "Observability", description: "Correlate example logs, metrics and traces in one workspace.",
    metrics: [{ label: "Traces captured", value: "4,881" }, { label: "Error traces", value: "42" }, { label: "P95 latency", value: "218 ms" }],
    activity: [
      { name: "trace_a914", source: "Gateway", status: "Completed", time: "14:32:08", tone: "success" },
      { name: "trace_c81a", source: "Billing upstream", status: "503 Error", time: "14:31:19", tone: "error" },
      { name: "trace_f52e", source: "Job runner", status: "Slow", time: "14:28:07", tone: "warning" },
    ],
  },
  ai: {
    title: "AI Intelligence", description: "A concept preview of AI-assisted investigations using correlated signals.",
    metrics: [{ label: "Signals correlated", value: "12" }, { label: "Open investigations", value: "2" }, { label: "Awaiting review", value: "1" }],
    activity: [
      { name: "Billing delivery failures", source: "Evidence correlation", status: "Review", time: "14:32:18", tone: "warning" },
      { name: "Queue depth change", source: "Anomaly detection", status: "Observed", time: "14:29:04", tone: "accent" },
      { name: "Restore time change", source: "Trend analysis", status: "Observed", time: "14:24:07", tone: "accent" },
    ],
  },
};
