import Link from "next/link"
import { getSiteInfo } from "@/lib/content"

const pages = [
  { href: "/agents", label: "Agents" },
  { href: "/wall-of-love", label: "Wall of love" },
  { href: "/media", label: "Media" },
]

/** Site menu. Must be a direct child of .site to stay in view on scroll. Pass the current path to mark the page you're on. */
export default function Navigation({ current }: { current?: string }) {
  const here = (href: string) => (href === current ? "page" : undefined)
  return (
    <nav className="nav" aria-label="Main">
      <div>
        {pages.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={here(href)}>{label}</Link>
        ))}
      </div>
      <Link className="name" href="/">{getSiteInfo().name}</Link>
      <div>
        <Link className="btn" href="/contact" aria-current={here("/contact")}>Get in touch</Link>
      </div>
    </nav>
  )
}
