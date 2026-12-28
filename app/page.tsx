import Link from "next/link"
import Navigation from "@/components/navigation"
import FooterSection from "@/components/footer-section"
import home from "@/content/home.json"
import { agentHref } from "@/lib/agents"
import { getUserImpactContent } from "@/lib/content"

export default function HomePage() {
  return (
    <div className="site">
      <Navigation current="/" />
      <header className="top home">
        <section className="hero">
          <h1>I help companies get AI agents to <em>pay off.</em></h1>
          <p>Former Google engineer. Startup founder (3 exits). Fractional chief product officer. I will build and deploy production-grade AI agents for you.</p>
          <Link className="btn" href="/contact">Free consultation <span aria-hidden="true">→</span></Link>
        </section>
        <img className="photo" src="/portrait.webp" width={800} height={800} alt="Kanad Bahalkar with arms crossed" />
        <div className="logos">
          <span>Google</span>
          <a href="https://www.sendpotion.com">Potion</a>
          <a href="https://www.ibtimes.com/potions-founder-kanad-bahalkar-using-artificial-intelligence-change-way-sales-are-made-3616026">Knit Health</a>
          <a href="https://www.usebubbles.com">Bubbles</a>
          <a href="https://www.hellopatient.com">Hello Patient</a>
        </div>
      </header>

      <main>
        <section className="nums">
          <h2>From Google to startups, I've spent my career shipping products people love.</h2>
          <div>
            {getUserImpactContent().metrics.map((m) => <p key={m.title}><b>{m.value}</b>{m.title}</p>)}
          </div>
        </section>

        <section className="quote white" aria-label="What people say">
          {/* The dots are radio buttons, so switching quotes needs no JavaScript */}
          <div className="slides" role="radiogroup" aria-label="Choose a quote">
            {home.quotes.map((q, i) => (
              <input key={q.name} type="radio" name="quote" defaultChecked={i === 0} aria-label={`Quote from ${q.name}`} />
            ))}
            <div>
              {home.quotes.map((q) => (
                <figure key={q.name}>
                  <blockquote>{q.quote}</blockquote>
                  <figcaption>
                    <img src={q.image} alt="" width={88} height={88} />
                    <b>{q.name}</b>, {q.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <Link className="more" href="/wall-of-love">Read more on the wall of love <span aria-hidden="true">→</span></Link>
        </section>

        <section>
          <div className="split">
            <h2>My <em>active agents</em></h2>
            <p>Five of the ten systems I've built. Each one hands its work to a person before anything goes public.</p>
          </div>
          <ol className="rows">
            {home.agents.map((agent, i) => (
              <li key={agent.name}>
                <Link className="row numbered" href={agentHref(agent.name)}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <h3>{agent.name}</h3>
                  <p>{agent.summary}</p>
                </Link>
              </li>
            ))}
          </ol>
          <Link className="more" href="/agents">See all agents <span aria-hidden="true">→</span></Link>
        </section>

        <section className="white">
          <h2 className="gap">Talks and interviews</h2>
          <div className="trio">
            {home.talks.map((talk) => (
              <a key={talk.link} href={talk.link}>
                <img src={talk.image} alt="" loading="lazy" />
                <h3>{talk.title}</h3>
                <small>{talk.source}</small>
              </a>
            ))}
          </div>
          <div className="news">
            <span>Covered by</span>
            {home.press.map((p) => <a key={p.name} href={p.link}>{p.name}</a>)}
          </div>
        </section>

        <section>
          <div className="split">
            <h2>Three ways to work together</h2>
            <p>From strategic advice to hands-on leadership, pick the level of support that fits where you are.</p>
          </div>
          {home.services.map((service) => (
            <article key={service.name} className="offer">
              <div>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </div>
              <dl className="facts">
                {service.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}
              </dl>
            </article>
          ))}
          <div className="fit">
            <h3>Let's see if we're a <em>good fit.</em></h3>
            <div>
              <p>I take on a small number of clients so I can give each one real attention. Tell me what you're working on, and we'll figure out together if I'm the right person to help.</p>
              <Link className="more" href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="faq white">
          <h2>Common questions</h2>
          <div>
            {home.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
