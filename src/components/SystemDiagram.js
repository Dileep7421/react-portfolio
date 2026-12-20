import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks';

/*
 * A layered system map drawn from data: each layer is a row of boxes, top to bottom.
 * Layer 0 holds the people who use the product (dashed boxes).
 *
 * `system` is either an array of layers, or { layers, routes, description }.
 * A node is a label, or an object:
 *   label, sub       text in the box
 *   primary          highlight the box in the project colour
 *   side             a store beside its row (e.g. a database): joined sideways to the nearest main box,
 *                    and left out of the top-to-bottom wiring
 *   weight           relative width within its row (default 1)
 *   to               labels in the next row this box connects to (default: every main box there)
 *   align            label of a box higher up: sit in the same column, at the same width
 *   note             small text beside the box
 *
 * Each pair of rows is joined by a bus halfway between them. A dot travels one route per loop. Routes are
 * given as lists of labels, one per row from the top; without them, each loop takes a different box per row.
 */

const WIDTH = 420;
const MARGIN = 10;
const GAP_X = 10;
const SIDE_GAP = 22;
const NODE_H = 40;
const GAP_Y = 46;
const MAX_W = { 1: 220, 2: 170 };
const SECONDS_PER_ROW = 0.9;

const toNode = (n) => (typeof n === 'string' ? { label: n } : n);
const mainOf = (row) => row.filter((n) => !n.side);

function layout(layers) {
  const rows = layers.map((layer, r) => {
    const nodes = layer.map(toNode);
    const gaps = nodes.slice(1).map((n, i) => (n.side || nodes[i].side ? SIDE_GAP : GAP_X));
    const gapTotal = gaps.reduce((sum, g) => sum + g, 0);
    const units = nodes.reduce((sum, n) => sum + (n.weight ?? 1), 0);
    const fit = (WIDTH - 2 * MARGIN - gapTotal) / units;
    const unit = Math.min(fit, MAX_W[nodes.length] ?? fit);
    const y = MARGIN + r * (NODE_H + GAP_Y);
    let x = (WIDTH - (units * unit + gapTotal)) / 2;
    return nodes.map((n, i) => {
      const w = unit * (n.weight ?? 1);
      const node = { ...n, row: r, x, y, w, cx: x + w / 2, cy: y + NODE_H / 2 };
      x += w + (gaps[i] ?? 0);
      return node;
    });
  });

  rows.forEach((row) =>
    row.forEach((n) => {
      const target = n.align && rows.slice(0, n.row).flat().find((m) => m.label === n.align);
      if (target) Object.assign(n, { x: target.x, w: target.w, cx: target.cx });
    })
  );

  const height = 2 * MARGIN + layers.length * NODE_H + (layers.length - 1) * GAP_Y;
  return { rows, height };
}

const busY = (rows, r) => rows[r][0].y + NODE_H + GAP_Y / 2;

/** The main boxes in the next row that a box connects to. */
function nextOf(rows, n) {
  const below = rows[n.row + 1];
  if (!below) return [];
  const candidates = mainOf(below);
  return n.to ? candidates.filter((b) => n.to.includes(b.label)) : candidates;
}

/** Grey connectors, and the coloured segments that carry the moving dashes. */
function wires(rows) {
  const base = [];
  const flows = [];
  for (let r = 0; r < rows.length - 1; r += 1) {
    const top = mainOf(rows[r]).filter((t) => nextOf(rows, t).length);
    const bottom = mainOf(rows[r + 1]).filter((b) => top.some((t) => nextOf(rows, t).includes(b)));
    if (!top.length) continue;
    const yTop = rows[r][0].y + NODE_H;
    const yBottom = rows[r + 1][0].y;
    if (top.length === 1 && bottom.length === 1 && top[0].cx === bottom[0].cx) {
      flows.push(`M${top[0].cx} ${yTop} V${yBottom}`);
    } else {
      const y = busY(rows, r);
      const xs = [...top, ...bottom].map((n) => n.cx);
      base.push(`M${Math.min(...xs)} ${y} H${Math.max(...xs)}`);
      top.forEach((n) => flows.push(`M${n.cx} ${yTop} V${y}`));
      bottom.forEach((n) => flows.push(`M${n.cx} ${y} V${yBottom}`));
    }
  }

  // Side stores: from the nearest main box outwards
  rows.forEach((row) =>
    row
      .filter((s) => s.side)
      .forEach((s) => {
        const main = mainOf(row);
        if (!main.length) return;
        const hub = main.reduce((a, b) => (Math.abs(b.cx - s.cx) < Math.abs(a.cx - s.cx) ? b : a));
        flows.push(
          s.cx < hub.cx ? `M${hub.x} ${s.cy} H${s.x + s.w}` : `M${hub.x + hub.w} ${s.cy} H${s.x}`
        );
      })
  );

  return { base, flows };
}

/** The boxes each dot visits: from explicit routes, or one box per row chosen by loop number. */
function routesOf(rows, routes) {
  if (routes) {
    return routes
      .map((labels) => labels.map((label, r) => rows[r]?.find((n) => n.label === label)))
      .filter((path) => path.length > 1 && path.every(Boolean));
  }
  const loops = Math.max(...rows.map((row) => mainOf(row).length));
  return Array.from({ length: loops }, (_, k) => {
    const first = mainOf(rows[0]);
    const path = [first[k % first.length]];
    for (let next = nextOf(rows, path[0]); next.length; next = nextOf(rows, path[path.length - 1])) {
      path.push(next[k % next.length]);
    }
    return path;
  });
}

const pathOf = (rows, nodes) =>
  nodes
    .slice(1)
    .reduce((d, n, i) => `${d} V${busY(rows, nodes[i].row)} H${n.cx} V${n.cy}`, `M${nodes[0].cx} ${nodes[0].cy}`);

/**
 * Keeps a dot parked (hidden behind a box) except during its own slot of the cycle.
 * `share` is how much of its slot it spends moving, so shorter routes keep the same speed.
 */
function timing(k, loops, share) {
  const points = [];
  const times = [];
  if (k > 0) {
    points.push(0);
    times.push(0);
  }
  const end = (k + share) / loops;
  points.push(0, 1);
  times.push(k / loops, end);
  if (end < 1) {
    points.push(1);
    times.push(1);
  }
  return { keyPoints: points.join(';'), keyTimes: times.map((t) => +t.toFixed(4)).join(';') };
}

const listOf = (names) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

const describe = (layers) =>
  layers
    .map((row) => listOf(row.map(toNode).map((n) => (n.sub ? `${n.label} (${n.sub})` : n.label))))
    .reduce((text, row, i) => (i === 0 ? `Requests flow from ${row}` : `${text}, then ${row}`), '')
    .concat('.');

export default function SystemDiagram({ id, name, system }) {
  const { layers, routes, description } = Array.isArray(system) ? { layers: system } : system;
  const reduced = usePrefersReducedMotion();
  const svgRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Pause the motion while the diagram is off screen.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      setPaused(!visible);
      if (visible) svg.unpauseAnimations?.();
      else svg.pauseAnimations?.();
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  const { rows, height } = layout(layers);
  const { base, flows } = wires(rows);
  const paths = routesOf(rows, routes);
  const loop = SECONDS_PER_ROW * (rows.length - 1) + 0.8;
  const titleId = `${id}-map-title`;
  const descId = `${id}-map-desc`;
  let order = 0;

  return (
    <svg
      ref={svgRef}
      className={`arch sysmap ${paused ? 'is-paused' : ''}`}
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-labelledby={titleId}
      aria-describedby={descId}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={titleId}>{name} system overview</title>
      <desc id={descId}>{description ?? describe(layers)}</desc>

      <g className="arch-wires" fill="none">
        {[...base, ...flows].map((d) => (
          <path key={d} d={d} className="arch-wire" />
        ))}
      </g>

      <g className="arch-flow-group" fill="none">
        {flows.map((d) => (
          <path key={d} d={d} className="arch-flow" />
        ))}
        {!reduced &&
          paths.map((nodes, k) => (
            <circle key={nodes.map((n) => n.label).join('>')} r="4" className="arch-pulse">
              <animateMotion
                dur={`${loop * paths.length}s`}
                repeatCount="indefinite"
                path={pathOf(rows, nodes)}
                calcMode="linear"
                {...timing(k, paths.length, (nodes.length - 1) / (rows.length - 1))}
              />
            </circle>
          ))}
      </g>

      {rows.map((row) =>
        row.map(({ label, sub, primary, side, note, row: r, x, y, w, cx, cy }) => {
          const cls = ['arch-node', r === 0 && 'is-aux', side && 'is-store', primary && 'has-flow']
            .filter(Boolean)
            .join(' ');
          const noteRight = cx < WIDTH / 2;
          order += 1;
          return (
            <g key={`${r}-${label}`} className={cls} style={{ '--i': order }}>
              <rect x={x} y={y} width={w} height={NODE_H} rx="10" />
              {sub ? (
                <>
                  <text x={cx} y={y + 17} className="arch-label">
                    {label}
                  </text>
                  <text x={cx} y={y + 30} className="arch-sub">
                    {sub}
                  </text>
                </>
              ) : (
                <text x={cx} y={y + NODE_H / 2 + 4} className={`arch-label ${primary ? '' : 'is-small'}`}>
                  {label}
                </text>
              )}
              {note && (
                <text
                  x={noteRight ? x + w + 12 : x - 12}
                  y={cy + 3}
                  textAnchor={noteRight ? 'start' : 'end'}
                  className="arch-note"
                >
                  {note}
                </text>
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}
