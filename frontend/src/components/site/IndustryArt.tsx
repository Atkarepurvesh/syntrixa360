import type { ReactNode } from "react";

function Scene({
  from,
  to,
  label,
  children,
}: {
  from: string;
  to: string;
  label: string;
  children: ReactNode;
}) {
  const id = `sky-${from.slice(1)}`;
  return (
    <svg
      viewBox="0 0 400 220"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className="block aspect-[400/220] h-auto w-full"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${id})`} />
      <circle cx="340" cy="46" r="24" fill="#fff" opacity="0.35" />
      {children}
    </svg>
  );
}

const box = (x: number, y: number, w = 42, h = 34) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y} width={w} height={h} rx="3" fill="#f6c27a" />
    <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill="#d99a4e" />
  </g>
);

const wheel = (x: number) => (
  <g key={x}>
    <circle cx={x} cy="182" r="14" fill="#0f172a" />
    <circle cx={x} cy="182" r="5" fill="#cbd5e1" />
  </g>
);

export function IndustryArt({ title }: { title: string }) {
  if (title.startsWith("Wholesale")) {
    return (
      <Scene
        from="#2563eb"
        to="#4f46e5"
        label="Warehouse shelves with cartons and a delivery truck"
      >
        <rect y="190" width="400" height="30" fill="#1e1b4b" opacity="0.5" />
        {[62, 110, 158].map((y) => (
          <rect key={y} x="24" y={y} width="160" height="6" fill="#c7d2fe" />
        ))}
        <rect x="24" y="36" width="6" height="154" fill="#c7d2fe" />
        <rect x="178" y="36" width="6" height="154" fill="#c7d2fe" />
        {[
          box(40, 76),
          box(90, 76),
          box(130, 84, 34, 26),
          box(48, 124),
          box(112, 124, 52),
          box(40, 172, 34, 18),
          box(100, 168, 46, 22),
        ]}
        <rect x="212" y="112" width="112" height="66" rx="6" fill="#fff" />
        <path d="M324 130h34l22 26v22h-56z" fill="#fbbf24" />
        <path d="M334 138h20l14 18h-34z" fill="#dbeafe" />
        {[wheel(240), wheel(300), wheel(356)]}
      </Scene>
    );
  }
  if (title.startsWith("Export")) {
    return (
      <Scene
        from="#0891b2"
        to="#059669"
        label="Cargo ship with containers on the sea and a plane overhead"
      >
        <path d="M70 52l62-14 6 8-42 18-6 22-8 1-1-18-18 6-6-7z" fill="#fff" />
        {["#f97316", "#facc15", "#ef4444", "#8b5cf6", "#3b82f6"].map((c, i) => (
          <rect
            key={c}
            x={96 + i * 42}
            y="112"
            width="38"
            height="28"
            rx="2"
            fill={c}
          />
        ))}
        {["#22c55e", "#f472b6", "#f97316"].map((c, i) => (
          <rect
            key={c}
            x={138 + i * 42}
            y="82"
            width="38"
            height="28"
            rx="2"
            fill={c}
          />
        ))}
        <rect x="312" y="92" width="34" height="48" fill="#fff" />
        <path d="M60 140h310l-34 44H96z" fill="#0f172a" />
        <path
          d="M0 178q25-14 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0v42H0z"
          fill="#a5f3fc"
          opacity="0.75"
        />
      </Scene>
    );
  }
  if (title.startsWith("Manufacturing")) {
    return (
      <Scene
        from="#f59e0b"
        to="#dc2626"
        label="Factory with chimneys and a conveyor line"
      >
        <circle cx="96" cy="44" r="14" fill="#fff" opacity="0.6" />
        <circle cx="116" cy="30" r="19" fill="#fff" opacity="0.5" />
        <rect x="62" y="60" width="24" height="80" fill="#7c2d12" />
        <rect x="100" y="78" width="22" height="62" fill="#7c2d12" />
        <path d="M36 176V122l62 28v-28l62 28v-28l62 28v26z" fill="#fff" />
        {[56, 98, 140, 182].map((x) => (
          <rect key={x} x={x} y="156" width="18" height="14" fill="#fbbf24" />
        ))}
        <rect x="232" y="170" width="150" height="14" rx="7" fill="#1f2937" />
        {[box(246, 140, 34, 30), box(298, 140, 34, 30), box(350, 146, 26, 24)]}
        <path d="M262 62h20v28l34 22-10 14-44-28z" fill="#1f2937" />
        <circle cx="272" cy="62" r="14" fill="#fde68a" />
        <rect y="184" width="400" height="36" fill="#450a0a" opacity="0.45" />
      </Scene>
    );
  }
  return (
    <Scene
      from="#7c3aed"
      to="#db2777"
      label="Trading shop with product stock and a rising sales chart"
    >
      <rect y="186" width="400" height="34" fill="#2e1065" opacity="0.45" />
      <rect x="34" y="92" width="166" height="94" fill="#fff" />
      <path d="M24 92l16-34h154l16 34z" fill="#4c1d95" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${24 + i * 31} 92h31a15.5 14 0 0 1-31 0z`}
          fill={i % 2 ? "#fbcfe8" : "#f472b6"}
        />
      ))}
      <rect x="52" y="126" width="74" height="42" fill="#ddd6fe" />
      <rect x="142" y="126" width="40" height="60" fill="#6d28d9" />
      {[box(58, 140, 28, 26), box(92, 146, 26, 20)]}
      {[42, 64, 88, 118].map((h, i) => (
        <rect
          key={h}
          x={232 + i * 36}
          y={186 - h}
          width="24"
          height={h}
          rx="4"
          fill="#fff"
          opacity={0.55 + i * 0.15}
        />
      ))}
      <path
        d="M236 122l36-22 36-10 50-40"
        fill="none"
        stroke="#fde047"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M340 46h24v24z" fill="#fde047" />
    </Scene>
  );
}
