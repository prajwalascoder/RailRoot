function url(value: string | undefined, allowLocal = false) {
  if (!value) return undefined;
  try {
    const parsed = new URL(value);
    const local = ["localhost", "127.0.0.1"].includes(parsed.hostname);
    if (parsed.username || parsed.password) return undefined;
    if (parsed.protocol === "https:" || (allowLocal && local && parsed.protocol === "http:")) {
      return parsed;
    }
  } catch {
    return undefined;
  }
}

export const site = {
  name: "Railroot",
  title: "Railroot — Unified Backend Infrastructure | Coming Soon",
  description: "Railroot is building a unified, open-source infrastructure platform for webhooks, jobs, queues, notifications, API testing, database backups and intelligent operations. Join early access.",
  origin: url(process.env.SITE_URL, true)?.origin,
  github: url(process.env.GITHUB_URL)?.href,
  contributing: url(process.env.CONTRIBUTING_URL)?.href,
  linkedin: url(process.env.LINKEDIN_URL)?.href,
  instagram: url(process.env.INSTAGRAM_URL)?.href,
  contact: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.CONTACT_EMAIL || "") ? process.env.CONTACT_EMAIL : undefined,
};

export const navigation = [
  { id: "platform", label: "Platform" },
  { id: "modules", label: "Modules" },
  { id: "intelligence", label: "Intelligence" },
  { id: "open-source", label: "Open Source" },
  { id: "roadmap", label: "Roadmap" },
] as const;
