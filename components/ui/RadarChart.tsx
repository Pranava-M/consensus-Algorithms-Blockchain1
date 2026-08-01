"use client";

import { motion } from "framer-motion";

export default function RadarChart({
  scalability,
  security,
  decentralization,
  size = 240,
}: {
  scalability: number;
  security: number;
  decentralization: number;
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2 + 6;
  const R = size * 0.36;

  const axes = [
    { label: "Scalability", angle: -90, val: scalability },
    { label: "Security", angle: 30, val: security },
    { label: "Decentralisation", angle: 150, val: decentralization },
  ];

  function pt(angleDeg: number, r: number): [number, number] {
    const a = (angleDeg * Math.PI) / 180;
    return [
      Number((cx + r * Math.cos(a)).toFixed(2)),
      Number((cy + r * Math.sin(a)).toFixed(2)),
    ];
  }

  const dataPoints = axes.map((ax) => pt(ax.angle, R * (ax.val / 10)));
  const dataPolygon = dataPoints.map((p) => p.join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size + 26}`} width="100%" height="auto" className="max-w-[280px]">
      {[0.25, 0.5, 0.75, 1].map((f) => {
        const gridPts = axes.map((ax) => pt(ax.angle, R * f).join(",")).join(" ");
        return (
          <polygon key={f} points={gridPts} fill="none" stroke="rgba(28,26,21,0.08)" strokeWidth={1} />
        );
      })}
      {axes.map((ax, i) => {
        const [x, y] = pt(ax.angle, R);
        return (
          <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(28,26,21,0.08)" strokeWidth={1} />
        );
      })}
      <motion.polygon
        key={dataPolygon}
        points={dataPolygon}
        fill="rgba(168,55,31,0.16)"
        stroke="#a8371f"
        strokeWidth={2}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={4} fill="#a8371f" stroke="#f2ede3" strokeWidth={1.5} />
      ))}
      {axes.map((ax, i) => {
        const [lx, ly] = pt(ax.angle, R + 30);
        return (
          <text
            key={i}
            x={lx}
            y={ly}
            textAnchor="middle"
            fontSize={11}
            fontFamily="var(--font-jetbrains), monospace"
            fill="#8a8171"
            fontWeight={500}
          >
            {ax.label}
          </text>
        );
      })}
    </svg>
  );
}
