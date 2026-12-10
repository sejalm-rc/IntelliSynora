import { motion, useReducedMotion } from "framer-motion";

// Hero illustration: a layered neural network with moving signals
// and a "training loss" panel. Pure SVG + Framer Motion.
const layers = [3, 5, 5, 3];
const xs = [70, 195, 325, 450];
const layerNames = ["Input", "Hidden", "Hidden", "Output"];

const nodes = layers.flatMap((count, layer) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${layer}-${i}`,
    layer,
    x: xs[layer],
    y: 30 + ((i + 0.5) * 290) / count,
  }))
);

const edges = [];
nodes.forEach((a) => {
  nodes.filter((b) => b.layer === a.layer + 1).forEach((b) => edges.push({ a, b }));
});

// Edges that carry a moving "signal"
const pulseEdges = [2, 11, 19, 27, 38, 49].map((i) => edges[i]);

export default function NeuralNetwork() {
  const still = useReducedMotion();

  return (
    <svg
      viewBox="0 0 520 460"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of a neural network with signals moving between layers"
    >
      {/* Connections */}
      <g stroke="#2859C5" strokeOpacity="0.2" strokeWidth="1">
        {edges.map(({ a, b }) => (
          <line key={`${a.id}-${b.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>

      {/* Moving signals */}
      {!still &&
        pulseEdges.map(({ a, b }, i) => (
          <motion.circle
            key={`pulse-${i}`}
            r="4"
            fill="#0D9488"
            initial={{ cx: a.x, cy: a.y, opacity: 0 }}
            animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.2, delay: i * 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "linear" }}
          />
        ))}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          r={n.layer === 3 ? 11 : 9}
          fill="#fff"
          stroke={n.layer === 3 ? "#0D9488" : "#2859C5"}
          strokeWidth="3"
          initial={{ cy: n.y }}
          animate={still ? { cy: n.y } : { cy: [n.y, n.y - 5, n.y] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: (i % 5) * 0.3 }}
        />
      ))}

      {/* Layer labels */}
      <g fontSize="12" fill="#64748B" textAnchor="middle" fontFamily="Inter, sans-serif">
        {layerNames.map((name, i) => (
          <text key={i} x={xs[i]} y="342">{name}</text>
        ))}
      </g>

      {/* Training loss panel */}
      <rect x="20" y="360" width="480" height="84" rx="6" fill="#fff" stroke="#2859C5" strokeOpacity="0.25" />
      <text x="36" y="381" fontSize="12" fontWeight="600" fill="#15243D" fontFamily="Inter, sans-serif">Training loss</text>
      <text x="484" y="381" fontSize="12" textAnchor="end" fill="#0D9488" fontFamily="Inter, sans-serif" fontWeight="600">converging</text>
      <motion.path
        d="M40 392 C 90 392, 110 424, 170 428 S 290 434, 340 432 S 440 435, 482 435"
        fill="none"
        stroke="#2859C5"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: still ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, ease: "easeOut", delay: 0.4 }}
      />
    </svg>
  );
}
