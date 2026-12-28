import Link from "next/link"
import { LINKEDIN_URL } from "@/lib/site"

/** Closing invitation plus the small print. Contact leaves the invitation out: it is one. */
export default function FooterSection({ invite = true }: { invite?: boolean }) {
  return (
    <footer className="foot">
      {invite && (
        <div className="end">
          <h2>Let's get your agents <em>working.</em></h2>
          <p>Tell me what you're running, or what you wish you were. I usually reply within a day or two.</p>
          <Link className="btn" href="/contact">Free consultation <span aria-hidden="true">→</span></Link>
        </div>
      )}
      <div className="base">
        <span>© 2026 Kanad Bahalkar</span>
        <div>
          <Link href="/agents">Agents</Link>
          <Link href="/wall-of-love">Wall of love</Link>
          <Link href="/media">Media</Link>
          <a href={LINKEDIN_URL}>LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
