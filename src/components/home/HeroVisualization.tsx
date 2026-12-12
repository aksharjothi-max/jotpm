"use client";

import { motion, useReducedMotion } from "motion/react";

const nodes = [
  { id: "strategy", label: "Strategy", x: 50, y: 18 },
  { id: "data", label: "Data", x: 82, y: 42 },
  { id: "people", label: "People", x: 70, y: 82 },
  { id: "process", label: "Process", x: 30, y: 82 },
  { id: "technology", label: "Technology", x: 18, y: 42 },
] as const;

const edges = [
  ["strategy", "data"],
  ["strategy", "technology"],
  ["data", "people"],
  ["people", "process"],
  ["process", "technology"],
  ["data", "process"],
  ["technology", "people"],
  ["strategy", "process"],
] as const;

function point(id: (typeof nodes)[number]["id"]) {
  const node = nodes.find((item) => item.id === id);
  if (!node) return { x: 0, y: 0 };
  return node;
}

export function HeroVisualization() {
  const reduce = useReducedMotion();

  return (
    <div className="relative aspect-square w-full max-w-lg">
      <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-labelledby="systemMapTitle">
        <title id="systemMapTitle">
          Interconnected map of strategy, data, people, process, and technology
        </title>
        <rect width="100" height="100" fill="transparent" />
        {edges.map(([from, to], index) => {
          const a = point(from);
          const b = point(to);
          return (
            <motion.line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#354355"
              strokeWidth="0.4"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 * index, duration: 0.6 }}
            />
          );
        })}
        {!reduce
          ? edges.map(([from, to], index) => {
              const a = point(from);
              const b = point(to);
              return (
                <motion.circle
                  key={`pulse-${from}-${to}`}
                  r="0.7"
                  fill="#B9A47E"
                  initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                  animate={{
                    cx: [a.x, b.x],
                    cy: [a.y, b.y],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    delay: index * 0.45,
                    ease: "easeInOut",
                  }}
                />
              );
            })
          : null}
        {nodes.map((node, index) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="4.2"
              fill="#19283A"
              stroke={node.id === "strategy" ? "#B9A47E" : "#354355"}
              strokeWidth="0.5"
              initial={reduce ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 * index }}
            />
            <text
              x={node.x}
              y={node.y + 8.8}
              textAnchor="middle"
              fill="#B2BECE"
              fontSize="3.2"
              letterSpacing="0.3"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
