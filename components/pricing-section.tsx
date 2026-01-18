"use client"

import Link from "next/link"

export default function PricingSection() {
  return (
    <div className="w-full flex flex-col justify-center items-center gap-2 border-b border-[rgba(55,50,47,0.12)]">
      {/* Header Section */}
      <div className="self-stretch px-6 md:px-24 py-12 md:py-16 flex justify-center items-center gap-6">
        <div className="w-full max-w-[586px] px-6 py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-4 shadow-none">
          {/* Services Badge */}
          <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)] shadow-xs">
            <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6 1V11M8.5 3H4.75C4.28587 3 3.84075 3.18437 3.51256 3.51256C3.18437 3.84075 3 4.28587 3 4.75C3 5.21413 3.18437 5.65925 3.51256 5.98744C3.84075 6.31563 4.28587 6.5 4.75 6.5H7.25C7.71413 6.5 8.15925 6.68437 8.48744 7.01256C8.81563 7.34075 9 7.78587 9 8.25C9 8.71413 8.81563 9.15925 8.48744 9.48744C8.15925 9.81563 7.71413 10 7.25 10H3.5"
                  stroke="#37322F"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">
              Consulting Services
            </div>
          </div>

          {/* Title */}
          <div className="self-stretch text-center flex justify-center flex-col text-[#49423D] text-3xl md:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
            Flexible engagement models for every stage
          </div>

          {/* Description */}
          <div className="self-stretch text-center text-[#605A57] text-base font-normal leading-7 font-sans">
            From strategic advisory to hands-on fractional leadership,
            <br />
            find the right level of support for your product journey.
          </div>
        </div>
      </div>

      {/* Pricing Cards Section */}
      <div className="self-stretch border-t border-[rgba(55,50,47,0.12)] flex justify-center items-center">
        <div className="flex justify-center items-start w-full">
          {/* Left Decorative Pattern */}
          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
              {Array.from({ length: 200 }).map((_, i) => (
                <div
                  key={i}
                  className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                ></div>
              ))}
            </div>
          </div>

          {/* Pricing Cards Container */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center gap-6 py-12 md:py-0">
            {/* Advisory Service */}
            <div className="flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border-r border-l border-[#E0DEDB] overflow-hidden flex flex-col justify-start items-start gap-8 bg-[rgba(255,255,255,0)]">
              {/* Service Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch flex justify-start flex-col text-[#49423D] text-3xl font-bold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                    Advisory
                  </div>
                  <div className="w-full max-w-[242px] text-[#49423D] text-base font-normal leading-6 font-sans">
                    Strategic guidance for critical product decisions and AI implementation.
                  </div>
                  <div className="text-[#847971] text-sm font-medium font-sans mt-2">
                    Month to month retainer
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="text-[#847971] text-sm font-medium font-sans mb-2">
                  What's covered?
                </div>
                {[
                  "Monthly strategy sessions",
                  "Product roadmap review",
                  "AI implementation guidance",
                  "Team structure advice",
                  "Async support via Slack/Email",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#9CA3AF"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 text-[rgba(55,50,47,0.80)] text-[12.5px] font-normal leading-5 font-sans">
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fractional CPO (Featured) */}
            <div className="flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 bg-[#37322F] overflow-hidden flex flex-col justify-start items-start gap-8">
              {/* Service Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch flex justify-start flex-col text-[#FBFAF9] text-3xl font-bold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                    Fractional CPO
                  </div>
                  <div className="w-full max-w-[242px] text-[#B2AEA9] text-sm font-normal leading-5 font-sans">
                    Part-time Chief Product Officer embedded in your team for hands-on leadership.
                  </div>
                  <div className="text-[#847971] text-sm font-medium font-sans mt-2">
                    Part-time engagement
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="text-[#847971] text-sm font-medium font-sans mb-2">
                  What's covered?
                </div>
                {[
                  "Everything in Advisory",
                  "Measure your Product-Market Fit",
                  "Team management",
                  "Roadmap planning & execution",
                  "Stakeholder management",
                  "Weekly drumbeat meetings",
                  "OKR setting & tracking",
                  "Product-Market Fit iteration",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#FF8000"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 text-[#F0EFEE] text-[12.5px] font-normal leading-5 font-sans">{feature}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshops & Training */}
            <div className="flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border-r border-l border-[#E0DEDB] overflow-hidden flex flex-col justify-start items-start gap-8">
              {/* Service Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch flex justify-start flex-col text-[#49423D] text-3xl font-bold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                    CPO Training
                  </div>
                  <div className="w-full max-w-[242px] text-[#49423D] text-base font-normal leading-6 font-sans">
                    Team enablement and skill development for AI product leadership.
                  </div>
                  <div className="text-[#847971] text-sm font-medium font-sans mt-2">
                    Custom engagements
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="text-[#847971] text-sm font-medium font-sans mb-2">
                  What's covered?
                </div>
                {[
                  "AI product strategy workshops",
                  "Team leadership training",
                  "Product discovery sessions",
                  "OKR framework setup",
                  "User research best practices",
                  "Agile & sprint planning",
                  "Custom curriculum design",
                  "Q&A and ongoing support",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#9CA3AF"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 text-[rgba(55,50,47,0.80)] text-[12.5px] font-normal leading-5 font-sans">
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Decorative Pattern */}
          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
              {Array.from({ length: 200 }).map((_, i) => (
                <div
                  key={i}
                  className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Get in Touch Button */}
      <div className="self-stretch py-8 sm:py-12 md:py-16 flex justify-center items-center">
        <Link href="/contact">
          <div className="h-11 md:h-12 px-8 md:px-10 py-2 relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
            <div className="w-32 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
            <div className="flex flex-col justify-center text-white text-sm md:text-[15px] font-medium leading-5 font-sans">
              Get in Touch
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
