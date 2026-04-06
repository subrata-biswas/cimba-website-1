"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const BLUE = "#0770E3";

const AGENTS = [
  {
    id: 1,
    init: "FA",
    color: "#0770E3",
    name: "Flux Analysis Agent",
    desc: "Identified 3 COGS variances requiring review",
    status: "done" as const,
    time: "2m ago",
  },
  {
    id: 2,
    init: "R",
    color: "#7C3AED",
    name: "Reconciliation Agent",
    desc: "Processing Q1 GL entries across 12 cost centers",
    status: "running" as const,
    time: "Now",
  },
  {
    id: 3,
    init: "RM",
    color: "#059669",
    name: "Risk Monitor Agent",
    desc: "No anomalies detected in credit portfolio",
    status: "done" as const,
    time: "14m ago",
  },
  {
    id: 4,
    init: "Re",
    color: "#D97706",
    name: "Reporting Agent",
    desc: "Executive summary delivered to CFO",
    status: "done" as const,
    time: "1h ago",
  },
];

function Spinner() {
  return (
    <div
      className="agent-spinner"
      style={{
        width: 18,
        height: 18,
        borderRadius: "50%",
        border: "2px solid #BFDBFE",
        borderTopColor: BLUE,
        flexShrink: 0,
      }}
    />
  );
}

function Check() {
  return (
    <div
      style={{
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: "#D1FAE5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path
          d="M2 5L4 7L8 3"
          stroke="#059669"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

interface Agent {
  id: number;
  init: string;
  color: string;
  name: string;
  desc: string;
  status: "done" | "running";
  time: string;
}

function AgentRow({ agent, delay }: { agent: Agent; delay: number }) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVis(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        padding: "10px 11px",
        borderRadius: 12,
        background: agent.status === "running" ? "#EFF6FF" : "transparent",
        border: `1px solid ${agent.status === "running" ? "#DBEAFE" : "transparent"}`,
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.45s ease, transform 0.45s ease",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 9,
          background: agent.color,
          color: "white",
          fontSize: 10,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {agent.init}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#111827",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {agent.name}
          </span>
          <span style={{ fontSize: 11, color: "#9CA3AF", flexShrink: 0 }}>
            {agent.time}
          </span>
        </div>
        <p
          style={{
            fontSize: 11.5,
            color: "#6B7280",
            marginTop: 2,
            lineHeight: 1.4,
          }}
        >
          &ldquo;{agent.desc}&rdquo;
        </p>
      </div>
      {agent.status === "running" ? <Spinner /> : <Check />}
    </div>
  );
}

export default function AgentActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
      className="w-full sm:w-[370px] bg-white rounded-[20px] border border-[#E5E7EB] overflow-hidden"
      style={{
        boxShadow:
          "0 4px 6px rgba(0,0,0,0.05), 0 20px 48px rgba(7,112,227,0.10)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderBottom: "1px solid #F3F4F6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            className="agent-pulse-dot"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#10B981",
            }}
          />
          <span
            style={{ fontSize: 12.5, fontWeight: 600, color: "#111827" }}
          >
            Cimba agents, running now
          </span>
        </div>
        <span
          style={{
            background: "#FEF3C7",
            color: "#D97706",
            borderRadius: 999,
            padding: "2px 9px",
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          1 running
        </span>
      </div>

      {/* Rows */}
      <div
        style={{
          padding: "10px 10px",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        {AGENTS.map((a, i) => (
          <AgentRow key={a.id} agent={a} delay={200 + i * 160} />
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 16px",
          borderTop: "1px solid #F3F4F6",
          fontSize: 11.5,
        }}
      >
        <span style={{ color: "#9CA3AF" }}>12 workflows completed today</span>
        <span style={{ color: BLUE, fontWeight: 600, cursor: "pointer" }}>
          View all →
        </span>
      </div>
    </motion.div>
  );
}
