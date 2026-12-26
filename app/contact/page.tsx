import Navigation from "@/components/navigation"

const LINKEDIN_URL = "https://www.linkedin.com/in/kanadbahalkar"

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col">
      <Navigation />

      <main className="flex-1 w-full max-w-[1060px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-[#49423D] text-3xl lg:text-5xl font-semibold leading-tight font-['Times_New_Roman',serif] tracking-tight">
              Let's work together
            </h1>
            <p className="text-[#605A57] text-base leading-7">
              Whether you need strategic guidance or hands-on product leadership, I'd love to hear about your challenges and explore how we can collaborate.
            </p>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#37322F] text-white rounded-full font-semibold text-base inline-flex justify-center items-center gap-3 hover:bg-[#2A2520] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
              </svg>
              Message me on LinkedIn
            </a>
            <p className="text-[#605A57] text-sm leading-6">
              Not connected yet? Send a connection request and add a short note.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <section className="p-8 bg-white rounded-2xl border border-[rgba(55,50,47,0.12)] flex flex-col gap-4">
              <h2 className="text-[#37322F] text-xl font-semibold">What to include</h2>
              <ul className="list-disc pl-5 flex flex-col gap-2 text-[#605A57] text-base leading-7">
                <li>What your company does and its stage</li>
                <li>The product problem you want to solve</li>
                <li>What you need: advisory, a fractional CPO, or a workshop</li>
              </ul>
            </section>

            <p className="p-6 bg-[rgba(255,128,0,0.10)] border border-[rgba(255,128,0,0.20)] rounded-xl text-[#37322F] text-sm leading-relaxed">
              <span className="font-semibold">Expected response time:</span> I typically respond within 24-48 hours during weekdays.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
