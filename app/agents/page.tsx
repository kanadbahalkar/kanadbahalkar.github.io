import type { Metadata } from "next"
import AgentBrowser from "@/components/agent-browser"
import { agentsHero } from "@/lib/agents"

export const metadata: Metadata = {
  title: "Agents | Kanad Bahalkar",
  description: agentsHero.description,
}

export default function AgentsPage() {
  return <AgentBrowser />
}
