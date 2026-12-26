import agentsData from "@/content/agents.json"

export type AgentStatus = "Live" | "Prototype" | "On demand" | "Paused"

/** One agent system. Labels are arrays of lines so the diagram can wrap them. */
export type Agent = {
  name: string
  status: AgentStatus
  description: string
  builtWith: string
  trigger: string[]
  steps: string[][]
  gate: string[]
  /** What happens after approval. Omitted when the work ends with the person. */
  next?: string[]
  /** Label for the feedback arrow from `next` back to the first step. */
  loop?: string
}

export const agentsHero = agentsData.hero
export const agentsDiagram = agentsData.diagram
export const agents = agentsData.agents as Agent[]

export const statusColor: Record<AgentStatus, string> = {
  Live: "#2E7D4F",
  Prototype: "#C25E00",
  "On demand": "#37322F",
  Paused: "#9A8F88",
}
