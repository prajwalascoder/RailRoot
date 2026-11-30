"use client";

import { useId } from "react";
import { useReducedMotion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartPoints } from "@/config/demo";

export default function Throughput({ range }: { range: "24h" | "12h" }) {
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <ResponsiveContainer width="100%" height={190} minWidth={0}>
      <AreaChart data={range === "24h" ? chartPoints : chartPoints.slice(6)} margin={{ top: 10, bottom: 0, right: 8, left: 0 }}>
        <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--chart)" stopOpacity={0.25} /><stop offset="100%" stopColor="var(--chart)" stopOpacity={0.01} /></linearGradient></defs>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="time" tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} minTickGap={25} interval="preserveStartEnd" />
        <YAxis width={37} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip labelStyle={{ color: "var(--text)" }} contentStyle={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: 6 }} />
        <Area name="Events" type="monotone" dataKey="events" stroke="var(--chart)" strokeWidth={2} fill={`url(#${id})`} animationDuration={500} isAnimationActive={!reduced} />
        <Area name="Retries" type="monotone" dataKey="retries" stroke="var(--warning)" strokeWidth={1.5} fill="none" animationDuration={500} isAnimationActive={!reduced} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
