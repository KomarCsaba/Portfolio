import type { ArchitectureDiagram as Diagram, Locale } from "@/types/content";

/**
 * Egyszerű, saját SVG-architektúradiagram. Asztali nézetben balról jobbra,
 * mobilon felülről lefelé rajzolódik ki, hogy a feliratok olvashatók maradjanak.
 */

const NODE_W = 184;
const GAP_X = 64;
const LINE_H = 16;
const PAD_Y = 18;

/** Egyszerű szótördelés karakterszám alapján. */
function wrap(text: string, max: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function nodeHeight(detailLines: number) {
  return PAD_Y * 2 + 20 + detailLines * LINE_H;
}

export function ArchitectureDiagram({
  diagram,
  locale,
  title,
}: {
  diagram: Diagram;
  locale: Locale;
  title: string;
}) {
  const nodes = diagram.nodes.map((n) => ({ ...n, lines: n.detail ? wrap(n.detail[locale], 24) : [] }));
  const maxLines = Math.max(...nodes.map((n) => n.lines.length));
  const h = nodeHeight(maxLines);
  const description = nodes
    .map((n) => (n.detail ? `${n.label} (${n.detail[locale]})` : n.label))
    .join(" → ");

  // Vízszintes (asztali) változat
  const width = nodes.length * NODE_W + (nodes.length - 1) * GAP_X;
  const height = h + 2;

  // Függőleges (mobil) változat
  const vW = 320;
  const vNodeW = 248;
  const vGap = 52;
  const vNodes = nodes.map((n) => ({ ...n, vLines: n.detail ? wrap(n.detail[locale], 30) : [] }));
  const vHeights = vNodes.map((n) => nodeHeight(n.vLines.length));
  const vTotal = vHeights.reduce((a, b) => a + b, 0) + (nodes.length - 1) * vGap + 2;

  const box = (emphasis?: boolean) => ({
    fill: emphasis ? "var(--color-surface-3)" : "var(--color-surface-2)",
    stroke: emphasis ? "var(--color-accent)" : "var(--color-line-strong)",
  });

  return (
    <figure className="rounded-lg border border-line bg-surface p-5 sm:p-8">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title}: ${description}`}
        className="hidden w-full md:block"
      >
        <defs>
          <marker id="arrow-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--color-subtle)" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = i * (NODE_W + GAP_X) + 1;
          const edge = diagram.edgeLabels?.[i];
          return (
            <g key={n.id}>
              <rect x={x} y={1} width={NODE_W - 2} height={h} rx={6} strokeWidth={1} {...box(n.emphasis)} />
              <text x={x + 16} y={1 + PAD_Y + 14} fill="var(--color-fg)" fontSize={15} fontWeight={500}>
                {n.label}
              </text>
              {n.lines.map((line, li) => (
                <text
                  key={li}
                  x={x + 16}
                  y={1 + PAD_Y + 20 + 14 + li * LINE_H}
                  fill="var(--color-muted)"
                  fontSize={12}
                >
                  {line}
                </text>
              ))}
              {i < nodes.length - 1 && (
                <g>
                  <line
                    x1={x + NODE_W - 2 + 6}
                    y1={1 + h / 2}
                    x2={x + NODE_W + GAP_X - 8}
                    y2={1 + h / 2}
                    stroke="var(--color-subtle)"
                    strokeWidth={1}
                    markerEnd="url(#arrow-h)"
                  />
                  {edge && (
                    <text
                      x={x + NODE_W + GAP_X / 2 - 2}
                      y={1 + h / 2 - 9}
                      textAnchor="middle"
                      fill="var(--color-subtle)"
                      fontSize={11}
                      fontFamily="var(--font-mono)"
                    >
                      {edge}
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}
      </svg>

      <svg viewBox={`0 0 ${vW} ${vTotal}`} role="img" aria-label={`${title}: ${description}`} className="w-full md:hidden">
        <defs>
          <marker id="arrow-v" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--color-subtle)" />
          </marker>
        </defs>
        {vNodes.map((n, i) => {
          const y = vHeights.slice(0, i).reduce((a, b) => a + b, 0) + i * vGap + 1;
          const nh = vHeights[i]!;
          const x = (vW - vNodeW) / 2;
          const edge = diagram.edgeLabels?.[i];
          return (
            <g key={n.id}>
              <rect x={x} y={y} width={vNodeW} height={nh} rx={6} strokeWidth={1} {...box(n.emphasis)} />
              <text x={x + 16} y={y + PAD_Y + 14} fill="var(--color-fg)" fontSize={15} fontWeight={500}>
                {n.label}
              </text>
              {n.vLines.map((line, li) => (
                <text key={li} x={x + 16} y={y + PAD_Y + 34 + li * LINE_H} fill="var(--color-muted)" fontSize={12}>
                  {line}
                </text>
              ))}
              {i < vNodes.length - 1 && (
                <g>
                  <line
                    x1={vW / 2}
                    y1={y + nh + 6}
                    x2={vW / 2}
                    y2={y + nh + vGap - 8}
                    stroke="var(--color-subtle)"
                    strokeWidth={1}
                    markerEnd="url(#arrow-v)"
                  />
                  {edge && (
                    <text
                      x={vW / 2 + 12}
                      y={y + nh + vGap / 2 + 4}
                      fill="var(--color-subtle)"
                      fontSize={11}
                      fontFamily="var(--font-mono)"
                    >
                      {edge}
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
