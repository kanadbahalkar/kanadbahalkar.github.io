import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import CTASection from "@/components/cta-section"
import FooterSection from "@/components/footer-section"
import AgentsDiagram from "@/components/agents-diagram"
import { agents, agentsDiagram, agentsHero, statusColor } from "@/lib/agents"

export const metadata: Metadata = {
  title: "Agents | Kanad Bahalkar",
  description: agentsHero.description,
}

function HatchedEdge() {
  return (
    <div aria-hidden="true" className="w-4 sm:w-6 md:w-8 lg:w-12 shrink-0 self-stretch relative overflow-hidden">
      <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
        {Array.from({ length: 300 }).map((_, i) => (
          <div
            key={i}
            className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
          />
        ))}
      </div>
    </div>
  )
}

export default function AgentsPage() {
  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col justify-start items-center">
      <Navigation />

      <main className="w-full px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] relative flex flex-col">
        <header className="py-10 sm:py-14 md:py-20 flex flex-col items-center gap-4 text-center">
          <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] rounded-[90px] flex items-center gap-2 border border-[rgba(2,6,23,0.08)] text-[#37322F] text-xs font-medium leading-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="5" cy="12" r="2.5" />
              <circle cx="19" cy="5" r="2.5" />
              <circle cx="19" cy="19" r="2.5" />
              <path d="M7.3 10.9L16.7 6.1M7.3 13.1L16.7 17.9" />
            </svg>
            {agentsHero.badge}
          </div>
          <h1 className="text-[#49423D] text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight font-['Times_New_Roman',serif] tracking-tight text-balance">
            {agentsHero.headline}
          </h1>
          <p className="max-w-[560px] text-[#605A57] text-base leading-7 text-pretty">{agentsHero.description}</p>
        </header>

        <section aria-labelledby="architecture" className="border-t border-[rgba(55,50,47,0.12)] py-10 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 id="architecture" className="text-[#49423D] text-2xl md:text-3xl font-semibold font-['Times_New_Roman',serif] tracking-tight">
              {agentsDiagram.headline}
            </h2>
            <p className="max-w-[600px] text-[#605A57] text-base leading-7">{agentsDiagram.description}</p>
          </div>
          <AgentsDiagram />
        </section>

        <section aria-labelledby="roster" className="border-t border-[rgba(55,50,47,0.12)] flex">
          <h2 id="roster" className="sr-only">What each agent does</h2>
          <HatchedEdge />
          {/* The 1px gaps show the rule colour, so the grid lines hold at any column count */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E0DDDA] border-x border-[#E0DDDA]">
            {agents.map((agent) => (
              <article key={agent.name} className="bg-[#F7F5F3] p-5 md:p-7 flex flex-col gap-3 sm:last:col-span-2 lg:last:col-span-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[#37322F] text-lg font-semibold leading-tight">{agent.name}</h3>
                  <span className="shrink-0 flex items-center gap-1.5 text-[#605A57] text-xs font-medium">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full border"
                      style={{
                        borderColor: statusColor[agent.status],
                        backgroundColor: agent.status === "Paused" ? "transparent" : statusColor[agent.status],
                      }}
                    />
                    {agent.status}
                  </span>
                </div>
                <p className="text-[#605A57] text-sm leading-relaxed flex-1">{agent.description}</p>
                <p className="text-[#605A57] text-xs leading-5">
                  <span className="font-semibold text-[#37322F]">Built with</span> {agent.builtWith}
                </p>
              </article>
            ))}
          </div>
          <HatchedEdge />
        </section>

        <CTASection />
        <FooterSection />
      </main>
    </div>
  )
}
