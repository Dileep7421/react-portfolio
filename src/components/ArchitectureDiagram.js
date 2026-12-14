import React, { useEffect, useState } from 'react';

/*
 * Simplified Kraftflix system overview on a 3-column grid (x 10–101 · 113–307 · 319–410).
 * Rows, top to bottom (y): Kraftflix hub 34–74 · Spotlight & Blueprint apps 118–158 · API gateway 202–242 ·
 * services 286–326 · data & AI 370–410 · AI providers 454–486.
 *
 * Users sign in once at the Kraftflix hub (Keycloak SSO), then open Spotlight or Blueprint with the same session,
 * so the Spotlight and Blueprint request paths start at the hub. Each product's path is coloured by the
 * .flow-<id> classes in Projects.css. Spotlight and Blueprint fan out from the AI services to every provider,
 * because each AI flow can be assigned any model.
 */

// Centre x of each AI provider box (OpenAI, Claude, Gemini, Bedrock, Runway)
const PROVIDER_X = [46, 128, 210, 292, 374];

/** Fan-out from the AI services to every provider: trunk at x, bus at y, landing offset from each box's centre. */
const fanPaths = ({ x, y, offset }) => PROVIDER_X.map((px) => `M${x} 410 V${y} H${px + offset} V454`);
// Same fan for the travelling dot: starts hidden inside the AI services box and ends hidden inside the provider box
const fanRoutes = ({ x, y, offset }) => PROVIDER_X.map((px) => `M${x} 390 V${y} H${px + offset} V470`);

const SPOTLIGHT_FAN = { x: 230, y: 423, offset: -12 };
const BLUEPRINT_FAN = { x: 292, y: 439, offset: 12 };

export const FLOWS = [
  {
    id: 'kraftflix',
    label: 'Kraftflix',
    // Kraftflix hub → gateway → Platform service → Razorpay
    segments: ['M210 74 V202', 'M150 242 V264 H55.5 V286', 'M55.5 326 V370'],
    route: 'M210 54 V222 H150 V264 H55.5 V390',
    dur: 4.4,
  },
  {
    id: 'spotlight',
    label: 'Spotlight',
    // Kraftflix hub (signed in) → Spotlight app → gateway → Spotlight service → AI services → any provider
    segments: [
      'M155.5 74 V118',
      'M155.5 158 V202',
      'M210 242 V264 H261.5 V286',
      'M261.5 326 V348 H230 V370',
      ...fanPaths(SPOTLIGHT_FAN),
    ],
    route: 'M155.5 54 V222 H210 V264 H261.5 V348 H230 V390',
    fan: SPOTLIGHT_FAN,
    // Which provider the dot visits on each loop (indexes into PROVIDER_X)
    order: [1, 3, 0, 4, 2],
    dur: 4.6,
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    // Kraftflix hub (signed in) → Blueprint app → gateway → Blueprint service → AI services → any provider
    segments: [
      'M264.5 74 V118',
      'M264.5 158 V202',
      'M270 242 V264 H364.5 V286',
      'M364.5 326 V348 H292 V370',
      ...fanPaths(BLUEPRINT_FAN),
    ],
    route: 'M264.5 54 V222 H270 V264 H364.5 V348 H292 V390',
    fan: BLUEPRINT_FAN,
    order: [3, 0, 2, 4, 1],
    dur: 5,
  },
];

const ALL = FLOWS.map((f) => f.id);

const NODES = [
  // Sign-in hub, with analytics and identity beside it
  { x: 10, y: 34, w: 91, label: 'PostHog', sub: 'Analytics', aux: true },
  { x: 113, y: 34, w: 194, label: 'Kraftflix', sub: 'Sign-in hub · Angular', flows: ALL },
  { x: 319, y: 34, w: 91, label: 'Keycloak', sub: 'SSO · OIDC', aux: true },
  // Apps opened from the hub
  { x: 113, y: 118, w: 85, label: 'Spotlight', sub: 'Angular', flows: ['spotlight'] },
  { x: 222, y: 118, w: 85, label: 'Blueprint', sub: 'Angular', flows: ['blueprint'] },
  // Edge
  { x: 113, y: 202, w: 194, label: 'API Gateway', sub: 'Spring Cloud Gateway', flows: ALL },
  // Services
  { x: 10, y: 286, w: 91, label: 'Platform', sub: 'Spring Boot', flows: ['kraftflix'] },
  { x: 113, y: 286, w: 91, label: 'Users', sub: 'Spring Boot' },
  { x: 216, y: 286, w: 91, label: 'Spotlight', sub: 'Spring Boot', flows: ['spotlight'] },
  { x: 319, y: 286, w: 91, label: 'Blueprint', sub: 'Spring Boot', flows: ['blueprint'] },
  // Data & AI
  { x: 10, y: 370, w: 91, label: 'Razorpay', sub: 'Payments', flows: ['kraftflix'] },
  { x: 113, y: 370, w: 194, label: 'AI services', sub: 'Python · FastAPI', flows: ['spotlight', 'blueprint'] },
  { x: 319, y: 370, w: 91, label: 'PostgreSQL', sub: 'Flyway' },
  // Providers: any of them can serve a Spotlight or Blueprint AI flow
  ...['OpenAI', 'Claude', 'Gemini', 'Bedrock', 'Runway'].map((label, i) => ({
    x: PROVIDER_X[i] - 36,
    y: 454,
    w: 72,
    h: 32,
    label,
    flows: ['spotlight', 'blueprint'],
  })),
];

const WIRES = [
  'M210 74 V202 M155.5 74 V118 M264.5 74 V118 M155.5 158 V202 M264.5 158 V202',
  'M150 242 V264 M210 242 V264 M270 242 V264 M55.5 264 H364.5 M55.5 264 V286 M158.5 264 V286 M261.5 264 V286 M364.5 264 V286',
  'M55.5 326 V348 M158.5 326 V348 M261.5 326 V348 M364.5 326 V348 M55.5 348 H364.5 M55.5 348 V370 M230 348 V370 M292 348 V370 M364.5 348 V370',
  [...fanPaths(SPOTLIGHT_FAN), ...fanPaths(BLUEPRINT_FAN)].join(' '),
];

// The hub signs users in with Keycloak and reports to PostHog; the gateway validates tokens with Keycloak.
const AUX_WIRES = ['M113 54 H101', 'M307 54 H319', 'M307 222 H364.5 V74'];

// Small notes on the hub → app links
const NOTES = [
  { x: 149, y: 99, anchor: 'end', text: 'same SSO session' },
  { x: 271, y: 99, anchor: 'start', text: 'same SSO session' },
];

// Share of each loop the dot spends travelling to the AI services; the rest is the hop to a provider.
const SPLIT = 0.6;

const gradientId = (flows) => `arch-grad-${flows.join('-')}`;
const SHARED = [...new Set(NODES.filter((n) => n.flows?.length > 1).map((n) => n.flows.join('|')))].map((k) =>
  k.split('|')
);

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

/**
 * The travelling dots for one product. A plain flow loops along its route.
 * A fanned flow travels to the AI services, then hops to one provider per loop,
 * visiting them in `flow.order`; every dot waits hidden behind a box when idle.
 */
function Pulses({ flow, begin }) {
  if (!flow.fan) {
    return (
      <circle r="4" className="arch-pulse">
        <animateMotion dur={`${flow.dur}s`} begin={begin} repeatCount="indefinite" path={flow.route} calcMode="linear" />
      </circle>
    );
  }

  const routes = fanRoutes(flow.fan);
  const loops = flow.order.length;
  return (
    <>
      <circle r="4" className="arch-pulse">
        <animateMotion
          dur={`${flow.dur}s`}
          begin={begin}
          repeatCount="indefinite"
          path={flow.route}
          calcMode="linear"
          keyPoints="0;1;1"
          keyTimes={`0;${SPLIT};1`}
        />
      </circle>
      {flow.order.map((provider, loop) => {
        const start = ((loop + SPLIT) / loops).toFixed(3);
        const last = loop === loops - 1;
        const end = ((loop + 1) / loops).toFixed(3);
        return (
          <circle key={provider} r="3.5" className="arch-pulse">
            <animateMotion
              dur={`${flow.dur * loops}s`}
              begin={begin}
              repeatCount="indefinite"
              path={routes[provider]}
              calcMode="linear"
              keyPoints={last ? '0;0;1' : '0;0;1;1'}
              keyTimes={last ? `0;${start};1` : `0;${start};${end};1`}
            />
          </circle>
        );
      })}
    </>
  );
}

/** Hover previews a product's path (mouse only); clicking pins it. */
export function flowHandlers(id, onHover) {
  return {
    onPointerEnter: (e) => e.pointerType === 'mouse' && onHover(id),
    onPointerLeave: (e) => e.pointerType === 'mouse' && onHover(null),
  };
}

export default function ArchitectureDiagram({ active = null, pinned = null, onHover = () => {}, onPin = () => {} }) {
  const reduced = usePrefersReducedMotion();

  return (
    <>
      <svg
        className={`arch ${active ? 'has-active' : ''}`}
        viewBox="0 26 420 468"
        role="img"
        aria-labelledby="arch-title arch-desc"
        preserveAspectRatio="xMidYMid meet"
      >
        <title id="arch-title">Kraftflix system architecture</title>
        <desc id="arch-desc">
          Users sign in once at the Kraftflix hub through Keycloak single sign-on, then open Spotlight or Blueprint
          with the same session. All three apps send requests through a Spring Cloud API Gateway. Kraftflix requests go
          to the Platform service and Razorpay for payments. Spotlight requests go to the Spotlight service, then the
          Python FastAPI AI services. Blueprint requests go to the Blueprint service, then the AI services. For both
          products the AI services call whichever model is assigned to that flow: OpenAI, Claude, Gemini, AWS Bedrock
          or Runway. Services store data in PostgreSQL, and PostHog collects product analytics.
        </desc>

        <defs>
          {SHARED.map((flows) => (
            <linearGradient key={flows.join('-')} id={gradientId(flows)} x1="0" y1="0" x2="1" y2="0">
              {flows.map((f, i) => (
                <stop
                  key={f}
                  offset={flows.length === 1 ? 0 : i / (flows.length - 1)}
                  style={{ stopColor: `var(--flow-${f})` }}
                />
              ))}
            </linearGradient>
          ))}
        </defs>

        <g className="arch-wires" fill="none">
          {WIRES.map((d) => (
            <path key={d} d={d} className="arch-wire" />
          ))}
          {AUX_WIRES.map((d) => (
            <path key={d} d={d} className="arch-wire is-aux" />
          ))}
        </g>

        <g className={`arch-notes ${active === 'kraftflix' ? 'is-dim' : ''}`} aria-hidden="true">
          {NOTES.map((n) => (
            <text key={n.x} x={n.x} y={n.y} textAnchor={n.anchor}>
              {n.text}
            </text>
          ))}
        </g>

        {FLOWS.map((f, i) => (
          <g
            key={f.id}
            className={`arch-flow-group flow-${f.id} ${active && active !== f.id ? 'is-dim' : ''}`}
            fill="none"
          >
            {f.segments.map((d) => (
              <path key={d} d={d} className="arch-flow" />
            ))}
            {!reduced && <Pulses flow={f} begin={`${-i * 1.7}s`} />}
          </g>
        ))}

        {NODES.map(({ x, y, w, h = 40, label, sub, flows = [], aux }, i) => {
          const cx = x + w / 2;
          const owner = flows.length === 1 ? flows[0] : active && flows.includes(active) ? active : null;
          const shared = !owner && flows.length > 1;
          const cls = [
            'arch-node',
            owner && `has-flow flow-${owner}`,
            shared && 'is-shared',
            aux && 'is-aux',
            active && !flows.includes(active) && 'is-dim',
          ]
            .filter(Boolean)
            .join(' ');
          const hoverable = flows.length === 1;
          return (
            <g
              key={`${label}-${x}-${y}`}
              className={cls}
              style={{ '--i': i }}
              {...(hoverable ? flowHandlers(flows[0], onHover) : {})}
            >
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="10"
                style={shared ? { stroke: `url(#${gradientId(flows)})` } : undefined}
              />
              {sub ? (
                <>
                  <text x={cx} y={y + 18} className="arch-label">
                    {label}
                  </text>
                  <text x={cx} y={y + 31} className="arch-sub">
                    {sub}
                  </text>
                </>
              ) : (
                <text x={cx} y={y + h / 2 + 4} className="arch-label is-small">
                  {label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <figcaption className="featured-legend">
        <span className="legend-hint">Trace a request</span>
        {FLOWS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`legend-btn flow-${f.id} ${active === f.id ? 'is-active' : ''}`}
            aria-pressed={pinned === f.id}
            onClick={() => onPin(pinned === f.id ? null : f.id)}
            {...flowHandlers(f.id, onHover)}
          >
            <i aria-hidden="true" /> {f.label}
          </button>
        ))}
      </figcaption>
    </>
  );
}
