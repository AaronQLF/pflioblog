"use client";

import React, { useState, useMemo } from "react";
import MacWindowCard from "./MacWindowCard";

type DomainId = "ml" | "quant" | "systems";
type NodeRing = "center" | "domain" | "subskill" | "tech";

interface RadialNode {
  id: string;
  label: string;
  ring: NodeRing;
  domain?: DomainId;
  parentId?: string;
  angleDeg: number; // ignored for center
  radius: number;
  context: string;
  summary: string;
}

interface DomainStyle {
  id: DomainId;
  name: string;
  color: string;
  pulse: string;
  lightBg: string;
  border: string;
}

const DOMAIN_STYLES: Record<DomainId, DomainStyle> = {
  ml: {
    id: "ml",
    name: "ML & Interpretability",
    color: "#000080",
    pulse: "#1084d0",
    lightBg: "#e6eeff",
    border: "#000080",
  },
  quant: {
    id: "quant",
    name: "Quant & Math",
    color: "#804000",
    pulse: "#d97706",
    lightBg: "#fff6e0",
    border: "#804000",
  },
  systems: {
    id: "systems",
    name: "Systems & Infra",
    color: "#005500",
    pulse: "#16a34a",
    lightBg: "#e6f7e6",
    border: "#005500",
  },
};

const CX = 400;
const CY = 400;
const R_DOMAIN = 108;
const R_SUBSKILL = 212;
const R_TECH = 326;

const NODES: RadialNode[] = [
  // ==================== CENTER HUB ====================
  {
    id: "core",
    label: "Aaron (Haroun) Guessous",
    ring: "center",
    angleDeg: 0,
    radius: 0,
    context: "ML Researcher · Quant · Co-Founder",
    summary:
      "Breadth across machine learning research, quantitative mathematics, and production software systems — connecting theory directly to deployed infrastructure.",
  },

  // ==================== RING 1: 3 CORE DOMAINS ====================
  {
    id: "dom_ml",
    label: "ML & AI",
    ring: "domain",
    domain: "ml",
    parentId: "core",
    angleDeg: -90,
    radius: R_DOMAIN,
    context: "UdeM / MILA · M.Sc.",
    summary:
      "Mechanistic interpretability, sparse autoencoders, quantization geometry, reinforcement learning, and Generative Flow Networks.",
  },
  {
    id: "dom_quant",
    label: "QUANT & MATH",
    ring: "domain",
    domain: "quant",
    parentId: "core",
    angleDeg: 30,
    radius: R_DOMAIN,
    context: "CDPQ · Divitae eVentures",
    summary:
      "Systematic alpha research, convex portfolio optimization, fixed-income risk modeling, and high-dimensional probability & geometry.",
  },
  {
    id: "dom_sys",
    label: "SYSTEMS",
    ring: "domain",
    domain: "systems",
    parentId: "core",
    angleDeg: 150,
    radius: R_DOMAIN,
    context: "Slalom FDE · Divitae eVentures",
    summary:
      "End-to-end engineering from low-latency LLM serving and enterprise data pipelines to interactive web apps and core platform architecture.",
  },

  // ==================== RING 2: 9 SUBSKILLS (EVERY 40 DEG) ====================
  // --- ML & AI (-130, -90, -50) ---
  {
    id: "sub_interp",
    label: "Mech Interp",
    ring: "subskill",
    domain: "ml",
    parentId: "dom_ml",
    angleDeg: -130,
    radius: R_SUBSKILL,
    context: "MILA Thesis",
    summary:
      "Reverse-engineering transformer circuits, activation patching, automated causal feature validation, and steering polysemantic models.",
  },
  {
    id: "sub_dl",
    label: "Deep Learning",
    ring: "subskill",
    domain: "ml",
    parentId: "dom_ml",
    angleDeg: -90,
    radius: R_SUBSKILL,
    context: "UdeM / MILA",
    summary:
      "Training, scaling, and quantizing neural architectures from first principles, with deep familiarity with low-bit weight geometry and GPU internals.",
  },
  {
    id: "sub_rl",
    label: "RL & GFlowNets",
    ring: "subskill",
    domain: "ml",
    parentId: "dom_ml",
    angleDeg: -50,
    radius: R_SUBSKILL,
    context: "MILA Research",
    summary:
      "Multi-modal sampling with Generative Flow Networks (Trajectory Balance), policy gradients, DPO, and discrete-time optimal control.",
  },

  // --- QUANT & MATH (-10, 30, 70) ---
  {
    id: "sub_opt",
    label: "Optimization",
    ring: "subskill",
    domain: "quant",
    parentId: "dom_quant",
    angleDeg: -10,
    radius: R_SUBSKILL,
    context: "CDPQ · Control",
    summary:
      "Multi-factor convex portfolio optimization under risk-parity, mean-CVaR, and KKT constraints for institutional portfolios.",
  },
  {
    id: "sub_risk",
    label: "Alpha & Risk",
    ring: "subskill",
    domain: "quant",
    parentId: "dom_quant",
    angleDeg: 30,
    radius: R_SUBSKILL,
    context: "CDPQ · Divitae",
    summary:
      "Cross-sectional factor signals, Brinson-Hood-Beebower attribution, Monte Carlo stress testing, and automated daily VaR / DV01 pipelines.",
  },
  {
    id: "sub_math",
    label: "Pure Math",
    ring: "subskill",
    domain: "quant",
    parentId: "dom_quant",
    angleDeg: 70,
    radius: R_SUBSKILL,
    context: "Olympiad · UdeM",
    summary:
      "Measure-theoretic probability, high-dimensional Euclidean geometry, sphere packings, combinatorics, and stochastic calculus.",
  },

  // --- SYSTEMS (110, 150, 190) ---
  {
    id: "sub_web",
    label: "Full-Stack Web",
    ring: "subskill",
    domain: "systems",
    parentId: "dom_sys",
    angleDeg: 110,
    radius: R_SUBSKILL,
    context: "personalGit · Portfolio",
    summary:
      "Modern TypeScript applications, infinite-canvas tooling, interactive 3D WebGL scenes, and local-first desktop/web platforms.",
  },
  {
    id: "sub_cloud",
    label: "Cloud & Data",
    ring: "subskill",
    domain: "systems",
    parentId: "dom_sys",
    angleDeg: 150,
    radius: R_SUBSKILL,
    context: "Slalom · CDPQ",
    summary:
      "High-throughput ETL pipelines, analytical data warehouses, and cloud-native infrastructure for financial services and ML workloads.",
  },
  {
    id: "sub_genai",
    label: "AI Infra & RAG",
    ring: "subskill",
    domain: "systems",
    parentId: "dom_sys",
    angleDeg: 190,
    radius: R_SUBSKILL,
    context: "Slalom FDE",
    summary:
      "Low-latency LLM serving (PagedAttention, P/D disaggregation), citation-verified enterprise RAG, and production agentic workflows.",
  },

  // ==================== RING 3: 18 TECHNOLOGIES (EVERY 20 DEG) ====================
  // Mech Interp (-140, -120)
  {
    id: "tech_sae",
    label: "SAEs",
    ring: "tech",
    domain: "ml",
    parentId: "sub_interp",
    angleDeg: -140,
    radius: R_TECH,
    context: "Interpretability",
    summary:
      "Sparse Autoencoders for decomposing polysemantic activations into monosemantic, causally steerable features.",
  },
  {
    id: "tech_tlens",
    label: "Attn Circuits",
    ring: "tech",
    domain: "ml",
    parentId: "sub_interp",
    angleDeg: -120,
    radius: R_TECH,
    context: "Interpretability",
    summary:
      "TransformerLens, activation patching, induction head analysis, and QK/OV circuit tracing.",
  },
  // Deep Learning (-100, -80)
  {
    id: "tech_pytorch",
    label: "PyTorch",
    ring: "tech",
    domain: "ml",
    parentId: "sub_dl",
    angleDeg: -100,
    radius: R_TECH,
    context: "Core ML Stack",
    summary:
      "Primary research and training framework for custom architectures, loss functions, and interpretability experiments.",
  },
  {
    id: "tech_cuda",
    label: "CUDA / Quant",
    ring: "tech",
    domain: "ml",
    parentId: "sub_dl",
    angleDeg: -80,
    radius: R_TECH,
    context: "Low-Level ML",
    summary:
      "FlashAttention memory hierarchy, low-bit weight quantization, and GPU throughput optimization.",
  },
  // RL & GFlowNets (-60, -40)
  {
    id: "tech_gfn",
    label: "GFlowNets",
    ring: "tech",
    domain: "ml",
    parentId: "sub_rl",
    angleDeg: -60,
    radius: R_TECH,
    context: "Generative RL",
    summary:
      "Trajectory Balance, Detailed Balance, and continuous/discrete flow-matching implementations from scratch.",
  },
  {
    id: "tech_dpo",
    label: "DPO / PMP",
    ring: "tech",
    domain: "ml",
    parentId: "sub_rl",
    angleDeg: -40,
    radius: R_TECH,
    context: "Control & Alignment",
    summary:
      "Direct Preference Optimization, REINFORCE policy gradients, Dynamic Programming, and Pontryagin's Maximum Principle.",
  },

  // Optimization (-20, 0)
  {
    id: "tech_cvxpy",
    label: "cvxpy",
    ring: "tech",
    domain: "quant",
    parentId: "sub_opt",
    angleDeg: -20,
    radius: R_TECH,
    context: "CDPQ",
    summary:
      "Multi-factor convex portfolio optimization with risk-parity and mean-CVaR constraints.",
  },
  {
    id: "tech_python_sci",
    label: "NumPy / SciPy",
    ring: "tech",
    domain: "quant",
    parentId: "sub_opt",
    angleDeg: 0,
    radius: R_TECH,
    context: "Numerical Computing",
    summary:
      "Vectorized linear algebra, numerical solvers, eigenvalue decompositions, and fast simulation loops.",
  },
  // Alpha & Risk (20, 40)
  {
    id: "tech_mc",
    label: "Monte Carlo",
    ring: "tech",
    domain: "quant",
    parentId: "sub_risk",
    angleDeg: 20,
    radius: R_TECH,
    context: "CDPQ",
    summary:
      "Scenario simulation for fixed-income portfolios under interest rate and credit spread shocks.",
  },
  {
    id: "tech_var",
    label: "VaR / DV01",
    ring: "tech",
    domain: "quant",
    parentId: "sub_risk",
    angleDeg: 40,
    radius: R_TECH,
    context: "CDPQ · Divitae",
    summary:
      "Automated daily risk metrics (Value at Risk, Expected Shortfall, DV01) and performance attribution.",
  },
  // Pure Math (60, 80)
  {
    id: "tech_prob",
    label: "Stochastic",
    ring: "tech",
    domain: "quant",
    parentId: "sub_math",
    angleDeg: 60,
    radius: R_TECH,
    context: "Mathematics",
    summary:
      "Probability theory, martingales, concentration inequalities, and statistical mechanics models.",
  },
  {
    id: "tech_geo",
    label: "High-Dim R^d",
    ring: "tech",
    domain: "quant",
    parentId: "sub_math",
    angleDeg: 80,
    radius: R_TECH,
    context: "Mathematics",
    summary:
      "High-dimensional Euclidean geometry, sphere packings, combinatorics, and embedding space manifolds.",
  },

  // Full-Stack Web (100, 120)
  {
    id: "tech_ts",
    label: "TypeScript",
    ring: "tech",
    domain: "systems",
    parentId: "sub_web",
    angleDeg: 100,
    radius: R_TECH,
    context: "Core Web Stack",
    summary:
      "Strict end-to-end TypeScript across web apps, data libraries, and desktop Electron builds.",
  },
  {
    id: "tech_next",
    label: "Next.js / 3D",
    ring: "tech",
    domain: "systems",
    parentId: "sub_web",
    angleDeg: 120,
    radius: R_TECH,
    context: "UI & Visualization",
    summary:
      "Next.js, React, Three.js / React Three Fiber, React Flow canvases, Tiptap, and KaTeX.",
  },
  // Cloud & Data (140, 160)
  {
    id: "tech_snow",
    label: "Snowflake",
    ring: "tech",
    domain: "systems",
    parentId: "sub_cloud",
    angleDeg: 140,
    radius: R_TECH,
    context: "Slalom · CDPQ",
    summary:
      "Enterprise data warehousing, SQL analytics, and automated portfolio/risk data feeds.",
  },
  {
    id: "tech_aws",
    label: "AWS / DBX",
    ring: "tech",
    domain: "systems",
    parentId: "sub_cloud",
    angleDeg: 160,
    radius: R_TECH,
    context: "Slalom · Divitae",
    summary:
      "AWS, Databricks, Docker, Flask APIs, and Cloudflare R2 content-addressed object storage.",
  },
  // AI Infra & RAG (180, 200)
  {
    id: "tech_vllm",
    label: "vLLM / KV",
    ring: "tech",
    domain: "systems",
    parentId: "sub_genai",
    angleDeg: 180,
    radius: R_TECH,
    context: "Inference Systems",
    summary:
      "PagedAttention, KV-cache memory budgeting, prefill/decode disaggregation, and latency optimization.",
  },
  {
    id: "tech_rag",
    label: "Agents / RAG",
    ring: "tech",
    domain: "systems",
    parentId: "sub_genai",
    angleDeg: 200,
    radius: R_TECH,
    context: "Slalom FDE",
    summary:
      "Production agentic workflows, citation-verified RAG over SEC filings, and financial compliance guardrails.",
  },
];

function polarToXY(angleDeg: number, radius: number): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

export default function SkillTreeCard() {
  const [selectedId, setSelectedId] = useState<string>("core");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filterDomain, setFilterDomain] = useState<"all" | DomainId>("all");

  const nodeMap = useMemo(() => {
    const m: Record<string, RadialNode> = {};
    for (const n of NODES) m[n.id] = n;
    return m;
  }, []);

  const coords = useMemo(() => {
    const m: Record<string, { x: number; y: number }> = {};
    for (const n of NODES) {
      m[n.id] = n.ring === "center" ? { x: CX, y: CY } : polarToXY(n.angleDeg, n.radius);
    }
    return m;
  }, []);

  const childrenMap = useMemo(() => {
    const m: Record<string, RadialNode[]> = {};
    for (const n of NODES) {
      if (n.parentId) {
        if (!m[n.parentId]) m[n.parentId] = [];
        m[n.parentId].push(n);
      }
    }
    return m;
  }, []);

  const activeFocusId = hoveredId ?? selectedId;
  const inspected = nodeMap[activeFocusId] ?? NODES[0];
  const inspectedParent = inspected.parentId ? nodeMap[inspected.parentId] : null;
  const inspectedChildren = childrenMap[inspected.id] ?? [];

  // Compute full highlighted radial chain (ancestors + descendants)
  const highlightedIds = useMemo(() => {
    const set = new Set<string>();

    if (filterDomain !== "all" && !hoveredId && selectedId === "core") {
      set.add("core");
      for (const n of NODES) {
        if (n.domain === filterDomain) set.add(n.id);
      }
      return set;
    }

    if (activeFocusId === "core") {
      if (filterDomain === "all") {
        for (const n of NODES) set.add(n.id);
      } else {
        set.add("core");
        for (const n of NODES) {
          if (n.domain === filterDomain) set.add(n.id);
        }
      }
      return set;
    }

    // Walk up to center
    let curr: RadialNode | undefined = nodeMap[activeFocusId];
    while (curr) {
      set.add(curr.id);
      curr = curr.parentId ? nodeMap[curr.parentId] : undefined;
    }

    // Walk down to all descendants
    const walkDown = (id: string) => {
      const kids = childrenMap[id] ?? [];
      for (const k of kids) {
        set.add(k.id);
        walkDown(k.id);
      }
    };
    walkDown(activeFocusId);

    return set;
  }, [activeFocusId, filterDomain, hoveredId, selectedId, nodeMap, childrenMap]);

  const edges = useMemo(
    () => NODES.filter((n) => n.parentId).map((child) => ({ parent: nodeMap[child.parentId!], child })),
    [nodeMap]
  );

  const ringLabel = (ring: NodeRing) => {
    switch (ring) {
      case "center":
        return "CORE HUB";
      case "domain":
        return "RING 1 · DOMAIN";
      case "subskill":
        return "RING 2 · SUBSKILL";
      case "tech":
        return "RING 3 · TECHNOLOGY";
    }
  };

  return (
    <MacWindowCard
      title="C:\HAROUN\SKILL_CONSTELLATION.EXE"
      actionText="3 DOMAINS · 9 SUBSKILLS · 18 TECHS"
    >
      {/* ==================== HEADER & DOMAIN FILTERS ==================== */}
      <div className="mb-4 pb-3 border-b-2 border-b-[#808080] space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#000080] block uppercase tracking-wider">
              ★ RADIAL KNOWLEDGE GRAPH · BREADTH &amp; DEPTH ★
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif mb-0">
              Skill &amp; Technology Tree
            </h2>
          </div>
          <span className="text-xs font-mono text-[#555555]">
            Center → Domains → Subskills → Technologies
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => {
              setFilterDomain("all");
              setSelectedId("core");
            }}
            className={`retro-btn text-[11px] ${
              filterDomain === "all" ? "font-bold !bg-white underline" : ""
            }`}
          >
            [ALL DOMAINS]
          </button>
          {(["ml", "quant", "systems"] as DomainId[]).map((domId) => {
            const st = DOMAIN_STYLES[domId];
            return (
              <button
                key={domId}
                type="button"
                onClick={() => {
                  setFilterDomain(domId);
                  setSelectedId(
                    domId === "ml" ? "dom_ml" : domId === "quant" ? "dom_quant" : "dom_sys"
                  );
                }}
                className={`retro-btn text-[11px] ${
                  filterDomain === domId ? "font-bold !bg-white underline" : ""
                }`}
              >
                <span
                  className="inline-block w-2 h-2 border border-black/50"
                  style={{ backgroundColor: st.color }}
                />
                {st.name}
              </button>
            );
          })}
          <span className="ml-auto text-[10px] text-[#555555] hidden sm:inline">
            Hover or click any node to trace its full path
          </span>
        </div>
      </div>

      {/* ==================== RADIAL CIRCULAR TREE CANVAS ==================== */}
      <div className="retro-inset rpg-canvas-bg p-2 sm:p-4 mb-4">
        <div className="relative w-full max-w-[740px] mx-auto aspect-square select-none">
          {/* Animated SVG Rings, Spokes & Signal Packets */}
          <svg
            viewBox="0 0 800 800"
            className="w-full h-full block"
            aria-label="Radial skill tree from core to domains, subskills, and technologies"
          >
            {/* Subtle Rotating Blueprint Orbit Rings */}
            <circle
              cx={CX}
              cy={CY}
              r={R_DOMAIN}
              fill="none"
              stroke="#808080"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              className="rpg-orbit-spin"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_SUBSKILL}
              fill="none"
              stroke="#808080"
              strokeOpacity="0.25"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              className="rpg-orbit-spin-rev"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_TECH}
              fill="none"
              stroke="#808080"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />

            {/* Ring Legend Labels along Top-Left Diagonal */}
            <text
              x={CX + 8}
              y={CY - R_DOMAIN + 14}
              fill="#666666"
              fontSize="9"
              fontFamily="Courier New, monospace"
              fontWeight="bold"
              opacity="0.6"
            >
              DOMAINS
            </text>
            <text
              x={CX + 8}
              y={CY - R_SUBSKILL + 14}
              fill="#666666"
              fontSize="9"
              fontFamily="Courier New, monospace"
              fontWeight="bold"
              opacity="0.6"
            >
              SUBSKILLS
            </text>
            <text
              x={CX + 8}
              y={CY - R_TECH + 14}
              fill="#666666"
              fontSize="9"
              fontFamily="Courier New, monospace"
              fontWeight="bold"
              opacity="0.6"
            >
              TECHNOLOGIES
            </text>

            {/* Radial Connections (Center -> Domain -> Subskill -> Technology) */}
            {edges.map(({ parent, child }) => {
              const p = coords[parent.id];
              const c = coords[child.id];
              const dom = child.domain ? DOMAIN_STYLES[child.domain] : DOMAIN_STYLES.ml;
              const isHighlighted =
                highlightedIds.has(parent.id) && highlightedIds.has(child.id);
              const isFocused = activeFocusId !== "core" || filterDomain !== "all";
              const dimmed = isFocused && !isHighlighted;

              // Slight curve for domain->subskill and subskill->tech for organic radial flow
              const midR = (parent.radius + child.radius) / 2;
              const midAngle =
                parent.ring === "center"
                  ? child.angleDeg
                  : (parent.angleDeg + child.angleDeg) / 2;
              const ctrl = polarToXY(midAngle, midR);
              const pathD =
                parent.ring === "center"
                  ? `M ${p.x} ${p.y} L ${c.x} ${c.y}`
                  : `M ${p.x} ${p.y} Q ${ctrl.x} ${ctrl.y} ${c.x} ${c.y}`;

              return (
                <g key={`edge-${parent.id}-${child.id}`} opacity={dimmed ? 0.18 : 1}>
                  {/* Solid Base Conduit */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={dom.color}
                    strokeOpacity={isHighlighted ? 0.85 : 0.45}
                    strokeWidth={
                      child.ring === "domain"
                        ? isHighlighted
                          ? 4
                          : 3
                        : child.ring === "subskill"
                        ? isHighlighted
                          ? 3
                          : 2.2
                        : isHighlighted
                        ? 2.2
                        : 1.5
                    }
                  />

                  {/* Animated Dashed Energy Flow */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isHighlighted && isFocused ? "#ffff66" : dom.pulse}
                    strokeWidth={isHighlighted ? 1.6 : 1}
                    className={
                      isHighlighted && isFocused ? "rpg-mana-line-fast" : "rpg-mana-line"
                    }
                  />

                  {/* Traveling Retro Pixel Packet */}
                  {(!dimmed && (child.ring !== "tech" || (isHighlighted && isFocused))) && (
                    <rect
                      x={isHighlighted && isFocused ? "-3" : "-2"}
                      y={isHighlighted && isFocused ? "-3" : "-2"}
                      width={isHighlighted && isFocused ? "6" : "4"}
                      height={isHighlighted && isFocused ? "6" : "4"}
                      fill={isHighlighted && isFocused ? "#ffff00" : "#ffffff"}
                      stroke="#000000"
                      strokeWidth="0.9"
                    >
                      <animateMotion
                        dur={
                          isHighlighted && isFocused
                            ? "1.1s"
                            : child.ring === "domain"
                            ? "2.0s"
                            : "2.6s"
                        }
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </rect>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Interactive HTML Nodes Overlay (Aligned 1:1 with 800x800 SVG) */}
          {NODES.map((node) => {
            const { x, y } = coords[node.id];
            const leftPct = (x / 800) * 100;
            const topPct = (y / 800) * 100;

            const isSelected = selectedId === node.id;
            const isHighlighted = highlightedIds.has(node.id);
            const isFocused = activeFocusId !== "core" || filterDomain !== "all";
            const isDimmed = isFocused && !isHighlighted;

            const dom = node.domain ? DOMAIN_STYLES[node.domain] : null;

            return (
              <div
                key={node.id}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 ${
                  node.ring === "center"
                    ? "z-30"
                    : node.ring === "domain"
                    ? "z-20"
                    : "z-10"
                } ${isDimmed ? "opacity-35" : "opacity-100"}`}
              >
                {node.ring === "center" && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId("core");
                      setFilterDomain("all");
                    }}
                    onMouseEnter={() => setHoveredId("core")}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`w-[72px] h-[72px] sm:w-[86px] sm:h-[86px] flex flex-col items-center justify-center bg-[#000080] text-white border-2 border-t-white border-l-white border-r-black border-b-black shadow-[3px_3px_0px_rgba(0,0,0,0.6)] cursor-pointer hover:scale-105 transition-transform ${
                      isSelected ? "ring-2 ring-[#facc15]" : ""
                    }`}
                  >
                    <span className="font-mono text-[8px] sm:text-[9px] text-[#ffff66] font-bold tracking-widest">
                      ★ CORE ★
                    </span>
                    <span className="font-serif font-bold text-xs sm:text-sm tracking-wide leading-tight">
                      AARON
                    </span>
                    <span className="font-mono text-[7px] sm:text-[8px] text-white/85">
                      (HAROUN)
                    </span>
                  </button>
                )}

                {node.ring === "domain" && dom && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(node.id);
                      setFilterDomain(node.domain!);
                    }}
                    onMouseEnter={() => setHoveredId(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{ backgroundColor: dom.color }}
                    className={`px-2 py-1 sm:px-2.5 sm:py-1.5 text-white font-mono text-[9px] sm:text-[11px] font-bold border-2 border-t-white border-l-white border-r-black border-b-black shadow-[2px_2px_0px_rgba(0,0,0,0.55)] cursor-pointer hover:scale-105 transition-transform whitespace-nowrap ${
                      isSelected ? "ring-2 ring-[#facc15]" : ""
                    }`}
                  >
                    {node.label}
                  </button>
                )}

                {node.ring === "subskill" && dom && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(node.id);
                      setFilterDomain("all");
                    }}
                    onMouseEnter={() => setHoveredId(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      backgroundColor: isSelected ? dom.color : dom.lightBg,
                      color: isSelected ? "#ffffff" : dom.color,
                      borderColor: dom.border,
                    }}
                    className={`px-1.5 py-0.5 sm:px-2 sm:py-1 font-mono text-[8px] sm:text-[10px] font-bold border-2 shadow-[2px_2px_0px_rgba(0,0,0,0.35)] cursor-pointer hover:scale-105 transition-transform whitespace-nowrap ${
                      isSelected ? "ring-2 ring-black" : ""
                    }`}
                  >
                    {node.label}
                  </button>
                )}

                {node.ring === "tech" && dom && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(node.id);
                      setFilterDomain("all");
                    }}
                    onMouseEnter={() => setHoveredId(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      borderTopColor: dom.color,
                    }}
                    className={`px-1.5 py-0.5 font-mono text-[8px] sm:text-[9.5px] font-bold border border-[#808080] border-t-2 shadow-[1px_1px_0px_rgba(0,0,0,0.3)] cursor-pointer hover:scale-110 transition-transform whitespace-nowrap ${
                      isSelected
                        ? "bg-[#ffff99] text-black ring-1 ring-black"
                        : "bg-white text-black hover:bg-[#ffffcc]"
                    }`}
                  >
                    {node.label}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== BOTTOM NODE DOSSIER ==================== */}
      <div className="retro-inset bg-white text-black p-3.5 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-b-[#c0c0c0] pb-2 mb-2.5">
          <div>
            <div className="font-bold text-base font-serif text-black leading-tight">
              {inspected.label}
            </div>
            <div className="text-[10px] text-[#555555]">
              {ringLabel(inspected.ring)} · Context: <b>{inspected.context}</b>
            </div>
          </div>

          {inspected.domain && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 text-white uppercase"
              style={{ backgroundColor: DOMAIN_STYLES[inspected.domain].color }}
            >
              {DOMAIN_STYLES[inspected.domain].name}
            </span>
          )}
        </div>

        <p className="font-serif text-[14px] leading-relaxed text-black mb-3">
          {inspected.summary}
        </p>

        {/* Clickable Parent & Child Links */}
        <div className="pt-2 border-t border-[#c0c0c0] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[10px]">
          {inspectedParent && (
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#555555]">PARENT:</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(inspectedParent.id);
                  setFilterDomain("all");
                }}
                className="underline font-bold text-[#0000ee] cursor-pointer"
              >
                {inspectedParent.label}
              </button>
            </div>
          )}

          {inspectedChildren.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-[#555555]">
                {inspected.ring === "subskill" ? "TECHNOLOGIES:" : "BRANCHES:"}
              </span>
              {inspectedChildren.map((child) => (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(child.id);
                    setFilterDomain("all");
                  }}
                  className="tag font-bold text-[#0000ee] hover:bg-[#ffffcc] cursor-pointer"
                >
                  {child.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </MacWindowCard>
  );
}
