import type { AgentPage, FlowNode, FlowSide } from "@/lib/agents"

const kinds: Record<FlowNode["kind"], string> = {
  agent: "AI agent",
  person: "A person decides",
  tool: "Tool, data or script",
  off: "Switched off for now",
}

function Node({ node, dir }: { node: FlowNode; dir?: FlowSide["dir"] }) {
  return (
    <div className={`node by-${node.kind}`} data-dir={dir}>
      <b>{node.title}</b>
      {node.note && <span>{node.note}</span>}
    </div>
  )
}

function Arrow({ both }: { both?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <path d={`M3 16H29M24 11L29 16L24 21${both ? "M8 11L3 16L8 21" : ""}`} />
    </svg>
  )
}

/** An agent's architecture, top to bottom. On phones the side boxes tuck in under the step they belong to. */
export default function AgentFlow({ flow, loop }: Pick<AgentPage, "flow" | "loop">) {
  const nodes = flow.flatMap((t) => ("group" in t ? t.items : [t.left, t.main, t.right].filter((n) => n !== undefined)))
  const target = loop && flow[loop.to]

  return (
    <figure>
      <ul className="key">
        {(Object.keys(kinds) as FlowNode["kind"][]).filter((k) => nodes.some((n) => n.kind === k)).map((k) => (
          <li key={k}><i className={`node by-${k}`} />{kinds[k]}</li>
        ))}
      </ul>
      <div className={loop ? "flow looped" : "flow"}>
        {flow.map((tier, i) =>
          "group" in tier ? (
            <div key={i} className="tier group" style={{ gridRow: i + 1 }}>
              <p>{tier.group}</p>
              <div className={tier.ordered ? "ordered" : undefined} data-count={tier.items.length}>
                {tier.items.map((n, j) => (
                  <div key={n.title}>{tier.ordered && j > 0 && <Arrow />}<Node node={n} /></div>
                ))}
              </div>
            </div>
          ) : (
            <div key={i} className="tier" style={{ gridRow: i + 1 }}>
              <Node node={tier.main} />
              {tier.left && <><Node node={tier.left} dir={tier.left.dir} /><Arrow both={tier.left.dir === "both"} /></>}
              {tier.right && (
                <>
                  <Node node={tier.right} dir={tier.right.dir} />
                  <span className={tier.right.dir === "in" ? "flip" : undefined}><Arrow both={tier.right.dir === "both"} /></span>
                </>
              )}
            </div>
          ),
        )}
        {loop && target && (
          <div
            className={`loop${"group" in target ? " to-group" : target.left ? "" : " to-main"}`}
            style={{ gridRow: `${loop.to + 1} / ${loop.from + 2}` }}
            aria-hidden="true"
          ><i /></div>
        )}
      </div>
      {loop && <figcaption><span aria-hidden="true">↺</span> {loop.text}</figcaption>}
    </figure>
  )
}
