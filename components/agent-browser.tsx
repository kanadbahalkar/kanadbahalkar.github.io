import Link from "next/link"
import AgentFlow from "@/components/agent-flow"
import FooterSection from "@/components/footer-section"
import Navigation from "@/components/navigation"
import { agentHref, agentPages, agents, agentsHero, agentSlug } from "@/lib/agents"

/**
 * Every agent on the left, one agent in full on the right.
 * Phones show one side at a time: the list on /agents, the agent on its own page.
 */
export default function AgentBrowser({ slug }: { slug?: string }) {
  const index = slug ? agents.findIndex((a) => agentSlug(a.name) === slug) : 0
  const agent = agents[index]
  const page = agentPages[agentSlug(agent.name)]
  const next = agents[(index + 1) % agents.length]
  const planned = agent.status === "Planned"
  const PageTitle = slug ? "p" : "h1"
  const AgentTitle = slug ? "h1" : "h2"

  return (
    <div className={slug ? "site one-agent" : "site all-agents"}>
      <Navigation current="/agents" />
      <header className="top slim">
        <PageTitle className="title">The agents I <em>build and run</em></PageTitle>
        <p>{agentsHero.description}</p>
      </header>

      <main className="browse">
        <nav className="picker" aria-label="Agents">
          <ul>
            {agents.map((a) => (
              <li key={a.name}>
                <Link href={agentHref(a.name)} aria-current={a === agent ? (slug ? "page" : "true") : undefined}>
                  <b>{a.name}</b>
                  <p>{a.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="detail">
          <Link className="back" href="/agents"><span aria-hidden="true">←</span> All agents</Link>
          <header>
            <AgentTitle className="title">{agent.name}</AgentTitle>
            <p>{agent.description}</p>
            <dl className="facts">
              <div><dt>Starts</dt><dd>{agent.trigger.join(" ")}</dd></div>
              <div><dt>{planned ? "Works with" : "Built with"}</dt><dd>{agent.builtWith[0].toUpperCase() + agent.builtWith.slice(1)}</dd></div>
            </dl>
          </header>

          <section className="pair">
            <h2>{page.problem.title}</h2>
            <div>
              <p>{page.problem.text}</p>
              {planned && <p>This is a design, not a running agent yet. I can build it around the tools your team already uses.</p>}
            </div>
          </section>

          <section>
            <h2>Agent architecture</h2>
            <AgentFlow flow={page.flow} loop={page.loop} />
          </section>

          <section>
            <h2>Step by step</h2>
            <ol className="rows">
              {page.steps.map((step, i) => (
                <li key={step.title} className="row step">
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="pair">
            <div>
              <h2>Where a person decides</h2>
              <p>{page.decision}</p>
            </div>
            <div>
              <h2>What it will never do</h2>
              <ul className="bullets">
                {page.limits.map((limit) => <li key={limit}>{limit}</li>)}
              </ul>
            </div>
          </section>

          <Link className="next" href={agentHref(next.name)}>
            <span>Next agent</span>
            <b>{next.name} <span aria-hidden="true">→</span></b>
          </Link>
        </article>
      </main>

      <FooterSection />
    </div>
  )
}
