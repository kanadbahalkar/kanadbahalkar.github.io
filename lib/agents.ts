import agentsData from "@/content/agents.json"
import pagesData from "@/content/agent-pages.json"

export type AgentStatus = "Live" | "Prototype" | "On demand" | "Paused" | "Planned"

/** One agent system. Labels are arrays of lines so the diagram can wrap them. */
export type Agent = {
  name: string
  status: AgentStatus
  description: string
  /** For planned agents, what it would connect to. */
  builtWith: string
  trigger: string[]
  steps: string[][]
  gate: string[]
  /** What happens after approval. Omitted when the work ends with the person. */
  next?: string[]
  /** Label for the feedback arrow from `next` back to the first step. */
  loop?: string
}

/** One box in an agent's own diagram. "off" is an agent that is switched off for now. */
export type FlowNode = { kind: "agent" | "person" | "tool" | "off"; title: string; note?: string }
/** A box beside the main one: "in" feeds it, "out" receives from it, "both" goes back and forth. */
export type FlowSide = FlowNode & { dir: "in" | "out" | "both" }
export type FlowTier =
  | { main: FlowNode; left?: FlowSide; right?: FlowSide }
  | { group: string; items: FlowNode[]; ordered?: boolean }

export type AgentPage = {
  problem: { title: string; text: string }
  flow: FlowTier[]
  /** Results that feed an earlier tier. Tiers are counted from 0. */
  loop?: { from: number; to: number; text: string }
  steps: { title: string; text: string }[]
  decision: string
  limits: string[]
}

export const agentsHero = agentsData.hero
export const agents = agentsData.agents as Agent[]

export const agentSlug = (name: string) => name.toLowerCase().replace(/ /g, "-")
export const agentHref = (name: string) => `/agents/${agentSlug(name)}`
/** Page content, keyed by slug. */
export const agentPages = pagesData as unknown as Record<string, AgentPage>
