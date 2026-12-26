import { agents, agentsDiagram, statusColor, type Agent } from "@/lib/agents"

const INK = "#37322F"
const MUTED = "#605A57"
const RULE = "rgba(55,50,47,0.12)"
const ACCENT = "#FF8000"

// Column geometry, in SVG units (the drawing is 1060 wide, the site's content width)
const W = 1060
const HEADER = 44
const LANE = 84
const BOX_Y = 14
const BOX_H = 46
const TRIGGER = { x: 160, w: 104 }
const STEPS = { x: 292, w: 388, gap: 26 }
const GATE = { x: 712, w: 142 }
const NEXT = { x: 886, w: 162 }
const LANES_END = HEADER + agents.length * LANE
const FOUNDATION_Y = LANES_END + 44
const H = FOUNDATION_Y + 64

function Lines({ lines, x, y, fill = INK, weight = 500 }: {
  lines: string[]; x: number; y: number; fill?: string; weight?: number
}) {
  const top = y - ((lines.length - 1) * 15) / 2 + 4
  return (
    <text textAnchor="middle" fontSize="12" fontWeight={weight} fill={fill}>
      {lines.map((line, i) => (
        <tspan key={i} x={x} y={top + i * 15}>{line}</tspan>
      ))}
    </text>
  )
}

function Box({ x, y, w, lines }: { x: number; y: number; w: number; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={BOX_H} rx="6" fill="#FFFFFF" stroke="rgba(55,50,47,0.28)" />
      <Lines lines={lines} x={x + w / 2} y={y + BOX_H / 2} />
    </g>
  )
}

function Arrow({ from, to, y }: { from: number; to: number; y: number }) {
  return <line x1={from + 3} y1={y} x2={to - 3} y2={y} stroke={INK} strokeWidth="1.25" markerEnd="url(#agent-arrow)" />
}

function Lane({ agent, index }: { agent: Agent; index: number }) {
  const top = HEADER + index * LANE
  const boxY = top + BOX_Y
  const mid = boxY + BOX_H / 2
  const count = agent.steps.length
  const stepW = (STEPS.w - STEPS.gap * (count - 1)) / count
  const stepX = (i: number) => STEPS.x + i * (stepW + STEPS.gap)
  const loopY = boxY + BOX_H + 13
  const loopTo = stepX(0) + stepW / 2
  const loopFrom = NEXT.x + NEXT.w / 2
  const loopLabelX = STEPS.x + STEPS.w / 2 + 89
  const loopLabelW = (agent.loop?.length ?? 0) * 6.2 + 12

  return (
    <g>
      <line x1="0" y1={top} x2={W} y2={top} stroke={RULE} />
      <text x="0" y={mid - 3} fontSize="14" fontWeight="600" fill={INK}>{agent.name}</text>
      <circle cx="4" cy={mid + 13} r="3.5" fill={agent.status === "Paused" ? "none" : statusColor[agent.status]} stroke={statusColor[agent.status]} strokeWidth="1.25" />
      <text x="14" y={mid + 17} fontSize="12" fill={MUTED}>{agent.status}</text>

      <Lines lines={agent.trigger} x={TRIGGER.x + TRIGGER.w / 2} y={mid} fill={MUTED} weight={400} />
      <Arrow from={TRIGGER.x + TRIGGER.w - 4} to={STEPS.x} y={mid} />
      {agent.steps.map((step, i) => (
        <g key={i}>
          <Box x={stepX(i)} y={boxY} w={stepW} lines={step} />
          <Arrow from={stepX(i) + stepW} to={i === count - 1 ? GATE.x : stepX(i + 1)} y={mid} />
        </g>
      ))}
      {agent.next && (
        <>
          <Arrow from={GATE.x + GATE.w} to={NEXT.x} y={mid} />
          <Box x={NEXT.x} y={boxY} w={NEXT.w} lines={agent.next} />
        </>
      )}
      {agent.loop && (
        <>
          <path
            d={`M${loopFrom} ${boxY + BOX_H + 1} V${loopY} H${loopTo} V${boxY + BOX_H + 3}`}
            fill="none" stroke={MUTED} strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#agent-arrow)"
          />
          <rect x={loopLabelX - loopLabelW / 2} y={loopY - 8} width={loopLabelW} height="16" fill="#F7F5F3" />
          <text x={loopLabelX} y={loopY + 4} textAnchor="middle" fontSize="12" fill={MUTED}>{agent.loop}</text>
        </>
      )}
      {/* Drawn last so the label stays readable over the gate */}
      <Lines lines={agent.gate} x={GATE.x + GATE.w / 2} y={mid} weight={600} />
    </g>
  )
}

function WideDiagram() {
  const { columns, foundation } = agentsDiagram
  const chipW = (W - 160) / foundation.items.length
  const heading = { fontSize: 12, fontWeight: 600, fill: MUTED, textAnchor: "middle" as const }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Architecture of ${agents.length} agent systems. Each is triggered, runs its agent steps, and then waits for a person to decide before anything else happens. All share one foundation: ${foundation.items.join(", ")}.`}
      className="hidden lg:block w-full h-auto font-sans"
    >
      <defs>
        <marker id="agent-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 L7.5 4 L0 7.5 Z" fill={INK} />
        </marker>
      </defs>

      <rect x={GATE.x} y="4" width={GATE.w} height={LANES_END - 4} rx="10" fill="#FFEFDC" stroke={ACCENT} strokeWidth="1.5" />
      <text x={TRIGGER.x + TRIGGER.w / 2} y="28" {...heading}>{columns.trigger}</text>
      <text x={STEPS.x + STEPS.w / 2} y="28" {...heading}>{columns.steps}</text>
      <text x={GATE.x + GATE.w / 2} y="28" {...heading} fill={INK}>{columns.gate}</text>
      <text x={NEXT.x + NEXT.w / 2} y="28" {...heading}>{columns.next}</text>

      {agents.map((agent, i) => <Lane key={agent.name} agent={agent} index={i} />)}

      <line x1="0" y1={LANES_END} x2={W} y2={LANES_END} stroke={RULE} />
      <line x1={STEPS.x + STEPS.w / 2} y1={FOUNDATION_Y - 3} x2={STEPS.x + STEPS.w / 2} y2={LANES_END + 6} stroke={INK} strokeWidth="1.25" markerEnd="url(#agent-arrow)" />
      <text x={STEPS.x + STEPS.w / 2 + 12} y={LANES_END + 28} fontSize="12" fill={MUTED}>models, data and hosting</text>
      <rect x="0.75" y={FOUNDATION_Y} width={W - 1.5} height="52" rx="8" fill={INK} />
      <text x="18" y={FOUNDATION_Y + 30} fontSize="13" fontWeight="600" fill="#FFFFFF">{foundation.label}</text>
      {foundation.items.map((item, i) => (
        <text key={item} x={152 + chipW * i + chipW / 2} y={FOUNDATION_Y + 30} textAnchor="middle" fontSize="12" fill="#F0EBE6">{item}</text>
      ))}
    </svg>
  )
}

function Down() {
  return <div aria-hidden="true" className="text-center text-[#605A57] text-sm leading-6">↓</div>
}

/** The same lanes, stacked for narrow screens. */
function StackedDiagram() {
  const box = "rounded-md border border-[rgba(55,50,47,0.28)] bg-white px-3 py-2.5 text-center text-sm font-medium text-[#37322F]"
  return (
    <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-x-8">
      {agents.map((agent) => (
        <div key={agent.name} className="border-t border-[rgba(55,50,47,0.12)] py-6">
          <div className="flex items-baseline justify-between gap-4 pb-3">
            <h3 className="text-[#37322F] text-base font-semibold">{agent.name}</h3>
            <span className="text-[#605A57] text-sm text-right">{agent.trigger.join(" ")}</span>
          </div>
          {agent.steps.map((step, i) => (
            <div key={i}>
              <div className={box}>{step.join(" ")}</div>
              <Down />
            </div>
          ))}
          <div className="rounded-md border-[1.5px] border-[#FF8000] bg-[#FFEFDC] px-3 py-2.5 text-center text-sm font-semibold text-[#37322F]">
            {agent.gate.join(" ")}
          </div>
          {agent.next && (
            <>
              <Down />
              <div className={box}>{agent.next.join(" ")}</div>
            </>
          )}
          {agent.loop && <p className="pt-2 text-center text-sm text-[#605A57]">↺ {agent.loop}</p>}
        </div>
      ))}
      <div className="sm:col-span-2 rounded-lg bg-[#37322F] px-4 py-4 text-sm text-[#F0EBE6]">
        <div className="font-semibold text-white pb-1">{agentsDiagram.foundation.label}</div>
        {agentsDiagram.foundation.items.join(" · ")}
      </div>
    </div>
  )
}

export default function AgentsDiagram() {
  return (
    <figure className="w-full">
      <WideDiagram />
      <StackedDiagram />
    </figure>
  )
}
