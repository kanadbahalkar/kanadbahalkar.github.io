"use client"

import type React from "react"

// Badge component for consistency
function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)] shadow-xs">
      <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">{icon}</div>
      <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">
        {text}
      </div>
    </div>
  )
}

export default function DocumentationSection() {
  const cards = [
    {
      title: "AI Video Prospecting Platform",
      description: "Built and scaled Potion from concept to launch, helping sales teams personalize outreach at scale.",
      gradient: "from-blue-50 to-indigo-50",
    },
    {
      title: "Healthcare Product at Google",
      description: "Led UX engineering for Google Health initiatives, improving patient outcomes through better design.",
      gradient: "from-purple-50 to-pink-50",
    },
    {
      title: "Anti-Piracy Technology",
      description: "Co-founded PiraShield, protecting digital content across the internet with innovative search technology.",
      gradient: "from-green-50 to-teal-50",
    },
    {
      title: "Healthcare Coordination Platform",
      description: "Product leadership at Knit Health, streamlining care coordination and improving healthcare outcomes.",
      gradient: "from-orange-50 to-yellow-50",
    },
  ]

  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      {/* Header Section */}
      <div className="self-stretch px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
          <Badge
            icon={
              <div className="w-[10.50px] h-[10.50px] outline outline-[1.17px] outline-[#37322F] outline-offset-[-0.58px] rounded-full"></div>
            }
            text="Case Studies"
          />
          <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
            Building impactful products from 0 to 1
          </div>
          <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
            Real projects, real impact. See how strategic product leadership
            <br />
            drives growth for startups and established companies alike.
          </div>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="self-stretch flex justify-center items-start">
        <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
          {/* Left decorative pattern */}
          <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
              />
            ))}
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
            {cards.map((card, index) => {
            const isTopRow = index < 2
            const isLeftColumn = index % 2 === 0

              return (
                <div
                  key={index}
                className={`
                  p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6
                  ${isTopRow ? "border-b" : ""}
                  ${isLeftColumn ? "border-r-0 md:border-r" : ""}
                  border-[rgba(55,50,47,0.12)]
                `}
                  >
                {/* Card Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">
                      {card.title}
                  </h3>
                  <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                      {card.description}
                  </p>
                </div>
                </div>
              )
            })}
          </div>

        <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
          {/* Right decorative pattern */}
          <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
