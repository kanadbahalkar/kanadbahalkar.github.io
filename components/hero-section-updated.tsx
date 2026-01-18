/**
 * Updated Hero Component
 * This is an example of how to use the Text Content CMS
 * 
 * To use this component:
 * 1. Rename this file to use in place of existing hero
 * 2. Or use this as a reference for updating other components
 */

"use client"

import Link from "next/link"
import { getHeroContent, getSiteInfo } from "@/lib/content"
import { getDefaultCTA } from "@/lib/links"

export default function HeroSectionUpdated() {
  // Get content from CMS
  const hero = getHeroContent()
  const site = getSiteInfo()
  const cta = getDefaultCTA()

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] overflow-x-hidden flex flex-col">
      {/* Hero Content */}
      <div className="flex-1 w-full max-w-[1060px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Optional Badge */}
            {hero.badge.enabled && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[rgba(255,128,0,0.10)] border border-[rgba(255,128,0,0.20)] rounded-full w-fit">
                <div className="w-2 h-2 bg-[#FF8000] rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-[#37322F]">
                  {hero.badge.text}
                </span>
              </div>
            )}

            {/* Headline - Dynamic from CMS */}
            <h1 className="text-[#37322F] text-4xl md:text-5xl lg:text-6xl font-normal leading-tight font-serif">
              {hero.headline}
            </h1>

            {/* Description - Dynamic from CMS */}
            <p className="text-[rgba(55,50,47,0.80)] text-lg md:text-xl leading-relaxed font-sans">
              {hero.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={cta.href}>
                <div className="px-8 py-4 bg-[#37322F] text-white rounded-full font-semibold text-base hover:bg-[#2A2520] transition-all duration-300 shadow-lg hover:shadow-xl text-center">
                  {hero.cta.primary}
                </div>
              </Link>
              <Link href="/#case-studies">
                <div className="px-8 py-4 bg-white border-2 border-[#37322F] text-[#37322F] rounded-full font-semibold text-base hover:bg-[#37322F] hover:text-white transition-all duration-300 text-center">
                  {hero.cta.secondary}
                </div>
              </Link>
            </div>

            {/* Tech Stack - Dynamic from CMS */}
            {hero.techStack && (
              <div className="flex flex-col gap-3 mt-4">
                <div className="text-sm text-[rgba(55,50,47,0.60)] font-medium uppercase tracking-wide">
                  {hero.techStack.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {hero.techStack.items.map((tech, index) => (
                    <div
                      key={index}
                      className="px-3 py-1.5 bg-white border border-[rgba(55,50,47,0.12)] rounded-full text-sm text-[#37322F] font-medium"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Image/Visual */}
          <div className="flex justify-center items-center">
            <div className="w-full max-w-[500px] h-[400px] md:h-[500px] bg-gradient-to-br from-[#37322F] to-[#FF8000] rounded-2xl shadow-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-white text-lg font-medium mb-2">
                  [Your Headshot Here]
                </div>
                <div className="text-white/70 text-sm">
                  Replace with professional photo
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

