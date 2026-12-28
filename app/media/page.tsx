import type { Metadata } from "next"
import PageHeader from "@/components/page-header"
import FooterSection from "@/components/footer-section"
import { getMediaHero, getMediaItems } from "@/lib/content"

export const metadata: Metadata = {
  title: "Media | Kanad Bahalkar",
  description: getMediaHero().description,
}

type Item = { event: string; source?: string; title: string; date: string; image: string; link: string }

const newestFirst = (a: Item, b: Item) => Date.parse(`1 ${b.date}`) - Date.parse(`1 ${a.date}`)
const from = (item: Item) => item.source ?? item.event

function Grid({ items }: { items: Item[] }) {
  return (
    <div className="trio">
      {items.map((item) => (
        <a key={item.link} href={item.link}>
          <img src={item.image} alt="" loading="lazy" />
          <h3>{item.title}</h3>
          <small>{from(item)}, {item.date}</small>
        </a>
      ))}
    </div>
  )
}

export default function MediaPage() {
  const items = getMediaItems() as Item[]
  const isVideo = (item: Item) => item.image.startsWith("/media-video-")
  // Newest first, except the Ignite interview, which Kanad wants last
  const isIgnite = (item: Item) => item.image.includes("ignite")
  const videos = items.filter(isVideo).sort((a, b) => Number(isIgnite(a)) - Number(isIgnite(b)) || newestFirst(a, b))
  const press = items.filter((i) => i.event === "News").sort(newestFirst)
  const writing = items.filter((i) => !isVideo(i) && i.event !== "News").sort(newestFirst)

  return (
    <div className="site">
      <PageHeader current="/media" title={<>Talks, interviews and <em>press</em></>}>
        {getMediaHero().description}
      </PageHeader>

      <main>
        <section>
          <h2 className="gap">Watch and listen</h2>
          <Grid items={videos} />
        </section>

        <section className="white">
          <h2 className="gap">In the news</h2>
          <Grid items={press} />
        </section>

        <section>
          <h2 className="gap">Articles and features</h2>
          <Grid items={writing} />
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
