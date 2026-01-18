"use client"

import Link from "next/link"
import Navigation from "@/components/navigation"
import CTASection from "@/components/cta-section"
import FooterSection from "@/components/footer-section"
import {
  getWallOfLoveHero,
  getUserImpactContent,
  getCoworkerEndorsementsContent
} from "@/lib/content"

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

export default function WallOfLovePage() {
  // Get content from CMS
  const hero = getWallOfLoveHero()
  const userImpact = getUserImpactContent()
  const coworkerEndorsementsContent = getCoworkerEndorsementsContent()

  // Use items from content if available, otherwise fall back to placeholders
  const coworkerEndorsements = coworkerEndorsementsContent.items && coworkerEndorsementsContent.items.length > 0
    ? coworkerEndorsementsContent.items.map((item: any) => ({
      quote: item.quote,
      name: item.name,
      role: item.title, // Map title to role for consistency
      company: item.company,
      image: item.image
    }))
    : Array.from({ length: 16 }, (_, i) => ({
      ...coworkerEndorsementsContent.placeholder,
      quote: `${coworkerEndorsementsContent.placeholder.quote} - ${i + 1}`,
      name: `[Colleague Name ${i + 1}]`,
      role: `[Job Title ${i + 1}]`,
      company: `[Company Name ${i + 1}]`,
      image: coworkerEndorsementsContent.placeholder.image
    }))

  // Testimonial images array
  const testimonialImages = [
    "/testimonial-1.png",
    "/testimonial-2.png",
    "/testimonial-3.png",
    "/testimonial-4.png",
    "/testimonial-5.png",
    "/testimonial-6.png",
    "/testimonial-7.png",
    "/testimonial-8.png",
    "/testimonial-9.png",
    "/testimonial-10.png",
    "/testimonial-11.png",
    "/testimonial-12.png",
    "/testimonial-13.png",
    "/testimonial-14.png",
    "/testimonial-15.png",
    "/testimonial-16.png"
  ]

  // Split images into 3 columns
  const columns: string[][] = [[], [], []]
  testimonialImages.forEach((image, index) => {
    columns[index % 3].push(image)
  })

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col justify-start items-center">
      <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">
        {/* Navigation */}
        <Navigation />

        {/* Section 1: User Impact */}
        <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
          {/* Header */}
          <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
            <div className="w-full px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
              <Badge
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#37322F" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M2 17L12 22L22 17" stroke="#37322F" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M2 12L12 17L22 12" stroke="#37322F" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                }
                text={userImpact.badge}
              />
              <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                {userImpact.headline}
              </div>
              <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                {userImpact.description}
              </div>
            </div>
          </div>

          {/* Bento Grid Content */}
          <div className="w-full mx-auto flex justify-center items-start">
            <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
              <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                {Array.from({ length: 200 }).map((_, i) => (
                  <div
                    key={i}
                    className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 max-w-[900px] grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
              {userImpact.metrics.map((item: any, index: number) => {
                const isTopRow = index < 2
                const isLeftColumn = index % 2 === 0

                return (
                  <div
                    key={index}
                    className={`
              p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center items-center gap-4 sm:gap-6 text-center
              border-[rgba(55,50,47,0.12)] justify-start
            `}
                  >
                    <div className="text-[#37322F] text-5xl sm:text-6xl md:text-7xl font-semibold font-serif">
                      {item.value}
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">
                        {item.label}
                      </h3>
                      <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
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

        {/* Section 2: Coworker Endorsements (16 cards) */}
        <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
          {/* Header */}
          <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
            <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
              <Badge
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                text={coworkerEndorsementsContent.badge}
              />
              <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                {coworkerEndorsementsContent.headline}
              </div>
              <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                {coworkerEndorsementsContent.description}
              </div>
            </div>
          </div>

          {/* Bento Grid Content - 16 cards */}
          <div className="w-full mx-auto flex justify-center items-start">
            <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
              <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                {Array.from({ length: 300 }).map((_, i) => (
                  <div
                    key={i}
                    className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 max-w-[900px] grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
              {coworkerEndorsements.map((endorsement: any, index: number) => {
                const isLastRow = index >= coworkerEndorsements.length - 2
                const isLeftColumn = index % 2 === 0

                return (
                  <div
                    key={index}
                    className={`
              p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-start items-start gap-4
              ${!isLastRow ? "border-b" : ""} 
              ${isLeftColumn ? "border-r-0 md:border-r" : ""} 
              border-[rgba(55,50,47,0.12)]
            `}
                  >
                    {/* Avatar */}
                    {endorsement.image ? (
                      <img
                        src={endorsement.image}
                        alt={endorsement.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${['from-indigo-50 to-blue-50', 'from-emerald-50 to-green-50', 'from-rose-50 to-pink-50', 'from-amber-50 to-orange-50'][index % 4]} flex items-center justify-center`}>
                        <span className="text-[#37322F] text-sm font-semibold">
                          E{index + 1}
                        </span>
                      </div>
                    )}

                    {/* Quote */}
                    <p className="text-[#37322F] text-sm md:text-base font-normal leading-relaxed font-sans italic">
                      "{endorsement.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex flex-col gap-1">
                      <div className="text-[#37322F] text-sm font-semibold font-sans">{endorsement.name}</div>
                      <div className="text-[#605A57] text-xs font-medium font-sans">{endorsement.role}, {endorsement.company}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
              <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                {Array.from({ length: 300 }).map((_, i) => (
                  <div
                    key={i}
                    className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Image Gallery (3-column flex) */}
        <div className="w-full flex flex-col justify-center items-center">
          {/* Header */}
          <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 flex justify-center items-center gap-6">
            <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
              <Badge
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M3 21C3 17.4 5.4 15 9 15C12.6 15 15 17.4 15 21"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1 21C1 18.7909 2.79086 17 5 17C7.20914 17 9 18.7909 9 21"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M23 21C23 18.7909 21.2091 17 19 17C16.7909 17 15 18.7909 15 21"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M19 11C21.2091 11 23 9.20914 23 7C23 4.79086 21.2091 3 19 3C16.7909 3 15 4.79086 15 7C15 9.20914 16.7909 11 19 11Z"
                      stroke="#37322F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                text="Customer Testimonials"
              />
              <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                What customers of Potion are saying
              </div>
              <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                Endorsements from customers are by far the most satisfying.
              </div>
            </div>
          </div>

          {/* Image Gallery Content */}
          <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8">
              {columns.map((column, columnIndex) => (
                <div key={columnIndex} className="flex-1 flex flex-col gap-4 sm:gap-6 md:gap-8">
                  {column.map((image, imageIndex) => {
                    // Calculate global image index for alt text
                    const globalIndex = columnIndex + imageIndex * 3 + 1
                    return (
                      <img
                        key={imageIndex}
                        src={image}
                        alt={`Testimonial ${globalIndex}`}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <CTASection />

        {/* Footer Section */}
        <FooterSection />
      </div>
    </div>
  )
}

