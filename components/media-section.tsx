"use client"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { getMediaItems } from "@/lib/content"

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

export default function MediaSection() {
  const mediaItems = getMediaItems()

  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      {/* Header Section */}
      <div className="self-stretch px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
          <Badge
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  fill="#37322F"
                />
              </svg>
            }
            text="Media & Speaking"
          />
          <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col">
            <h1 className="text-[#37322F] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[64px] font-semibold leading-[1.1] font-['Times_New_Roman',serif]">
              Insights on AI and Product Leadership
            </h1>
            <p className="text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
              Speaking engagements, podcasts, and interviews where I share
              <br />
              expertise on building AI products and leading teams.
            </p>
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
          {mediaItems.slice(0, 4).map((item, index) => {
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
                {/* Media Thumbnail */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full h-[216px] sm:h-[216px] md:h-[216px] rounded-lg flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden"
                >
                  {/* External Link Icon */}
                  <div className="absolute top-3 right-3 z-10 bg-white/90 rounded-full p-1.5">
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
                  <Image src={item.image} alt={item.title} width={1000} height={1000} className="w-full h-full object-cover rounded-lg" />
                </a>

                {/* Card Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <div className="flex flex-col gap-2">
                    <div className="text-xs font-semibold text-[#FF8000] uppercase tracking-wide">{item.event}</div>
                    <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#847971] font-medium">{item.date}</div>
                  </div>
                  <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                    {item.description}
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

      {/* See All Button */}
      <div className="self-stretch py-8 sm:py-12 md:py-16 flex justify-center items-center">
        <Link href="/media">
          <div className="h-11 md:h-12 px-8 md:px-10 py-2 relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
            <div className="w-32 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
            <div className="flex flex-col justify-center text-white text-sm md:text-[15px] font-medium leading-5 font-sans">
              See All Media
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

