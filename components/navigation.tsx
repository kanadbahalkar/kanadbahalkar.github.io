"use client"

import Link from "next/link"
import { getSiteInfo } from "@/lib/content"

export default function Navigation() {
  const site = getSiteInfo()

  return (
    <div className="w-full sticky top-0 z-[100] bg-[#F7F5F3]/95 backdrop-blur-md max-w-[1060px] mx-auto px-2 sm:px-8 md:px-12 lg:px-0 h-12 sm:h-14 md:h-16 lg:h-[84px] flex justify-center items-center">
      <div className="w-full py-1.5 sm:py-2 px-3 sm:px-4 md:px-4 pr-2 sm:pr-3 bg-[#F7F5F3] backdrop-blur-sm shadow-[0px_0px_0px_2px_white] overflow-hidden rounded-[50px] flex justify-between items-center">
        <div className="flex justify-center items-center">
          <div className="flex justify-start items-center">
            <Link href="/">
              <div className="flex flex-col justify-center whitespace-nowrap text-[#2F3037] text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-5 font-sans cursor-pointer hover:opacity-70 transition-opacity">
                {site.name}
              </div>
            </Link>
          </div>
        </div>
        <div className="h-6 sm:h-7 md:h-8 flex justify-start items-center flex-row gap-2 sm:gap-3 md:gap-4 lg:gap-4">
          <Link href="/wall-of-love" className="hidden sm:flex justify-start items-center">
            <div className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] text-xs md:text-[13px] font-medium leading-[14px] font-sans cursor-pointer hover:text-[#37322F] transition-colors">
              Wall of love
            </div>
          </Link>
          <Link href="/agents" className="flex justify-start items-center">
            <div className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] text-xs md:text-[13px] font-medium leading-[14px] font-sans cursor-pointer hover:text-[#37322F] transition-colors">
              Agents
            </div>
          </Link>
          <Link href="/media" className="flex max-[359px]:hidden justify-start items-center">
            <div className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] text-xs md:text-[13px] font-medium leading-[14px] font-sans cursor-pointer hover:text-[#37322F] transition-colors">
              Media
            </div>
          </Link>
          <Link href="/contact">
            <div className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] bg-[#37322F] shadow-[0px_1px_2px_rgba(55,50,47,0.12)] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2a2521] transition-colors">
              <div className="flex flex-col justify-center whitespace-nowrap text-white text-xs md:text-[13px] font-medium leading-5 font-sans">
                Get in Touch
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}