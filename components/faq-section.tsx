"use client"

import { useState } from "react"

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "What is a Fractional Chief Product Officer?",
    answer:
      "A Fractional CPO provides part-time, executive-level product leadership to your company. You get the strategic expertise and hands-on guidance of a seasoned CPO without the full-time commitment. I work embedded in your team, typically 2-3 days per week, leading product strategy, team management, and roadmap execution.",
  },
  {
    question: "How do you approach AI product strategy?",
    answer:
      "I focus on finding real problems that AI can solve, not just applying AI for its own sake. My approach starts with understanding your users deeply, identifying high-impact use cases, and building MVPs to validate assumptions quickly. I help teams navigate technical complexity while keeping the focus on business outcomes and user value.",
  },
  {
    question: "What industries and company stages do you work with?",
    answer:
      "I primarily work with pre-seed stage to Series A startups in tech, AI, and SaaS. My sweet spot is helping founders transition from 0-to-1 product discovery to scalable product operations. I've worked with companies building AI tools, B2B platforms, and consumer applications. If you're at a pivot point or scaling challenge, I can help.",
  },
  {
    question: "What's your typical engagement model?",
    answer:
      "Engagements typically start with a 3-month initial commitment to allow for meaningful impact. For advisory work, I offer monthly retainers with regular strategy sessions. For fractional CPO roles, I'm embedded in your team 2-3 days per week. Workshops and training are custom-designed based on your team's specific needs and can range from half-day sessions to multi-week programs.",
  },
  {
    question: "How quickly can you start making an impact?",
    answer:
      "In the first 2 weeks, I conduct deep discovery to understand your product, team, and challenges. By week 3-4, you'll see concrete outputs like refined product strategy, improved team processes, or validated roadmap priorities. Most clients see measurable improvements in team velocity and product clarity within the first month.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a consultation call to discuss your specific challenges and goals. We'll explore whether there's a good fit and what engagement model makes the most sense for your situation. If we're aligned, I can typically start within 1-2 weeks depending on current commitments.",
  },
]

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="w-full flex justify-center items-start">
      <div className="flex-1 px-4 md:px-12 py-16 md:py-20 flex flex-col lg:flex-row justify-start items-start gap-6 lg:gap-12">
        {/* Left Column - Header */}
        <div className="w-full lg:flex-1 flex flex-col justify-center items-start gap-4 lg:py-5">
          <div className="w-full flex flex-col justify-center text-[#49423D] font-semibold leading-tight md:leading-[44px] font-['Times_New_Roman',serif] text-4xl tracking-tight">
            Frequently Asked Questions
          </div>
          <div className="w-full text-[#605A57] text-base font-normal leading-7 font-sans">
            Common questions about working together,
            <br className="hidden md:block" />
            engagement models, and expected outcomes.
          </div>
        </div>

        {/* Right Column - FAQ Items */}
        <div className="w-full lg:flex-1 flex flex-col justify-center items-center">
          <div className="w-full flex flex-col">
            {faqData.map((item, index) => {
              const isOpen = openItems.includes(index)

              return (
                <div key={index} className="w-full border-b border-[rgba(73,66,61,0.16)] overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-5 py-[18px] flex justify-between items-center gap-5 text-left hover:bg-[rgba(73,66,61,0.02)] transition-colors duration-200"
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1 text-[#49423D] text-base font-medium leading-6 font-sans">
                      {item.question}
                    </div>
                    <div className="flex justify-center items-center">
                      <ChevronDownIcon
                        className={`w-6 h-6 text-[rgba(73,66,61,0.60)] transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-5 pb-[18px] text-[#605A57] text-sm font-normal leading-6 font-sans">
                      {item.answer}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
