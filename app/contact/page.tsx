import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import FooterSection from "@/components/footer-section"
import { LINKEDIN_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact | Kanad Bahalkar",
  description: "Message Kanad Bahalkar on LinkedIn about advisory, fractional CPO work or a workshop.",
}

export default function ContactPage() {
  return (
    <div className="site min-h-screen flex flex-col">
      <Navigation current="/contact" />

      <main className="contact">
        <div>
          <h1>Let's work <em>together.</em></h1>
          <p className="lead">
            Every team is different, and I want to be sure I'm the right person to help yours. Tell me what you're working on, and we'll figure out together if it's a good fit.
          </p>
          <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            Message me on LinkedIn <span aria-hidden="true">→</span>
          </a>
          <p className="note">Not connected yet? Send a connection request and add a short note.</p>
        </div>

        <div>
          <h2>What to include</h2>
          <ul>
            <li>What your company does and its stage</li>
            <li>The product problem you want to solve</li>
            <li>What you need: advisory, a fractional CPO, or a workshop</li>
          </ul>
          <p className="note">I typically respond within 24-48 hours during weekdays.</p>
        </div>
      </main>

      <FooterSection invite={false} />
    </div>
  )
}
