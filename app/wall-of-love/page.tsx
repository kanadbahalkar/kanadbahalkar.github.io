import type { Metadata } from "next"
import PageHeader from "@/components/page-header"
import FooterSection from "@/components/footer-section"
import Person from "@/components/person"
import reviews from "@/content/reviews.json"
import { getCoworkerEndorsementsContent, getUserImpactContent, getWallOfLoveHero } from "@/lib/content"

export const metadata: Metadata = {
  title: "Wall of love | Kanad Bahalkar",
  description: getWallOfLoveHero().description,
}

export default function WallOfLovePage() {
  const colleagues = getCoworkerEndorsementsContent().items

  return (
    <div className="site">
      <PageHeader current="/wall-of-love" title={<>Real impact, real <em>testimonials</em></>}>
        {getWallOfLoveHero().description}
      </PageHeader>

      <main>
        <section>
          <h2 className="gap">What colleagues and team members say</h2>
          <div className="reviews">
            {colleagues.map((c) => (
              <figure key={c.name}>
                <p>{c.quote}</p>
                <Person name={c.name} role={`${c.title}, ${c.company}`} image={c.image} />
              </figure>
            ))}
          </div>
        </section>

        <section className="white">
          <h2 className="gap">What customers of Potion are saying</h2>
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.name}>
                {r.title && <h3>{r.title}</h3>}
                <p>{r.text}</p>
                <Person name={r.name} role={r.company} image={r.image} initial />
              </figure>
            ))}
          </div>
        </section>

        <section className="nums">
          <h2>What the work adds up to</h2>
          <div>
            {getUserImpactContent().metrics.map((m) => <p key={m.title}><b>{m.value}</b>{m.title}</p>)}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
