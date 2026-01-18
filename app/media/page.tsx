"use client"

import Link from "next/link"
import Navigation from "@/components/navigation"
import CTASection from "@/components/cta-section"
import FooterSection from "@/components/footer-section"
import {
  getMediaHero,
  getPublicSpeakingContent,
  getPodcastsContent,
  getMediaCoverageContent,
  getMediaItems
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

export default function MediaPage() {
  // Get content from CMS
  const hero = getMediaHero()
  const publicSpeakingContent = getPublicSpeakingContent()
  const podcastsContent = getPodcastsContent()
  const mediaCoverageContent = getMediaCoverageContent()
  // Generate speaking engagements from placeholder
  const publicSpeaking = Array.from({ length: 4 }, (_, i) => ({
    ...publicSpeakingContent.placeholder,
    event: `${publicSpeakingContent.placeholder.event} (${i + 1})`,
    image: ['from-blue-50 to-indigo-50', 'from-purple-50 to-pink-50', 'from-green-50 to-teal-50', 'from-orange-50 to-red-50'][i % 4]
  }))

  // Generate podcast appearances from placeholder
  const podcasts = Array.from({ length: 8 }, (_, i) => ({
    show: `${podcastsContent.placeholder.show} (${i + 1})`,
    title: podcastsContent.placeholder.title,
    date: podcastsContent.placeholder.date,
    duration: podcastsContent.placeholder.duration,
    description: podcastsContent.placeholder.description,
    image: ['from-blue-50 to-purple-50', 'from-green-50 to-teal-50', 'from-orange-50 to-red-50', 'from-pink-50 to-yellow-50'][i % 4]
  }))

  // Get actual media coverage items
  const mediaItems = getMediaItems()
  const mediaCoverage = mediaItems.map((item, i) => ({
    publication: item.event || mediaCoverageContent.placeholder.publication,
    title: item.title,
    date: item.date,
    description: item.description,
    image: item.image || ['from-blue-50 to-cyan-50', 'from-purple-50 to-violet-50', 'from-green-50 to-lime-50', 'from-orange-50 to-yellow-50'][i % 4],
    link: item.link
  }))
  

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col justify-start items-center">
      {/* Navigation */}
      <Navigation />

      {/* Media Coverage */}
      <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">
        {/* Header */}
        <div className="w-full max-w-[1060px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
          <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
            <Badge
              icon={
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
                    stroke="#37322F"
                    strokeWidth="2"
                  />
                  <path d="M9 7H15M9 11H15M9 15H11" stroke="#37322F" strokeWidth="2" strokeLinecap="round" />
                </svg>
              }
              text={mediaCoverageContent.badge}
            />
            <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
              {mediaCoverageContent.headline}
            </div>
            <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
              {mediaCoverageContent.description}
            </div>
          </div>
        </div>

        {/* Bento Grid Content */}
        <div className="w-full max-w-[1060px] mx-auto flex justify-center items-start">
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

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r border-[rgba(55,50,47,0.12)] max-w-[900px]">
            {mediaCoverage.map((item, index) => {
              const isLastRow = index >= mediaCoverage.length - 2
              const isLeftColumn = index % 2 === 0

              return (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    relative p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-start items-start gap-4
                    ${!isLastRow ? "border-b" : ""} 
                    ${isLeftColumn ? "border-r-0 md:border-r" : ""} 
                    border-[rgba(55,50,47,0.12)]
                    hover:bg-[rgba(55,50,47,0.02)] transition-colors cursor-pointer
                  `}
                >
                  {/* External Link Icon */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 bg-white/90 rounded-full p-1.5 shadow-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"
                        stroke="#605A57"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  {/* Publication Icon */}
                  {item.image && item.image.startsWith('/') ? (
                    <div className="w-full h-32 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className={`w-full h-32 bg-gradient-to-br ${item.image || 'from-blue-50 to-cyan-50'} rounded-lg flex items-center justify-center`}>
                      <div className="text-center">
                        <div className="text-sm font-medium text-[#37322F]">[Publication Logo]</div>
                      </div>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex flex-col gap-2">
                      <div className="text-xs font-semibold text-[#FF8000] uppercase tracking-wide">{item.publication}</div>
                      <h3 className="text-[#37322F] text-base md:text-lg font-semibold leading-tight font-sans">
                        {item.title}
                      </h3>
                      <div className="text-xs text-[#847971] font-medium">{item.date}</div>
                    </div>
                    <p className="text-[#605A57] text-sm font-normal leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </a>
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
        <CTASection />
        <FooterSection />
      </div>
    </div>
  )
}

