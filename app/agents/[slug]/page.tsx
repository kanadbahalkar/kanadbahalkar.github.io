import type { Metadata } from "next"
import AgentBrowser from "@/components/agent-browser"
import { agents, agentSlug } from "@/lib/agents"

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => agents.map((a) => ({ slug: agentSlug(a.name) }))

export function generateMetadata({ params }: Props): Metadata {
  const agent = agents.find((a) => agentSlug(a.name) === params.slug)!
  return { title: `${agent.name} | Kanad Bahalkar`, description: agent.description }
}

export default function AgentPage({ params }: Props) {
  return <AgentBrowser slug={params.slug} />
}
