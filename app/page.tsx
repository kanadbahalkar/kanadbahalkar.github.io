"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  getHeroContent,
  getTrustedByContent,
  getCaseStudiesContent,
  getExpertiseContent,
  getTestimonialsContent,
  getServicesContent,
  getFAQContent,
  getHomeCTAContent,
  getSiteInfo,
  getUserImpactContent
} from "@/lib/content"
import Navigation from "../components/navigation"
import SmartSimpleBrilliant from "../components/smart-simple-brilliant"
import YourWorkInSync from "../components/your-work-in-sync"
import EffortlessIntegration from "../components/effortless-integration-updated"
import NumbersThatSpeak from "../components/numbers-that-speak"
import DocumentationSection from "../components/documentation-section"
import MediaSection from "../components/media-section"
import AwardsSection from "../components/awards-section"
import BlogSection from "../components/blog-section"
import TestimonialsSection from "../components/testimonials-section"
import FAQSection from "../components/faq-section"
import PricingSection from "../components/pricing-section"
import CTASection from "../components/cta-section"
import FooterSection from "../components/footer-section"

// Reusable Badge Component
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

export default function LandingPage() {
  // Get content from CMS
  const hero = getHeroContent()
  const site = getSiteInfo()
  const trustedBy = getTrustedByContent()
  const caseStudies = getCaseStudiesContent()
  const userImpact = getUserImpactContent()

  const [activeCard, setActiveCard] = useState(0)
  const [progress, setProgress] = useState(0)
  const mountedRef = useRef(true)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      if (!mountedRef.current) return

      setProgress((prev) => {
        if (prev >= 100) {
          if (mountedRef.current) {
            setActiveCard((current) => (current + 1) % 3)
          }
          return 0
        }
        return prev + 2 // 2% every 100ms = 5 seconds total
      })
    }, 100)

    return () => {
      clearInterval(progressInterval)
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  const handleCardClick = (index: number) => {
    if (!mountedRef.current) return
    setActiveCard(index)
    setProgress(0)
  }

  const getDashboardContent = () => {
    switch (activeCard) {
      case 0:
        return <div className="text-[#828387] text-sm">Potion - AI Video Prospecting Platform</div>
      case 1:
        return <div className="text-[#828387] text-sm">Google Health - Healthcare Product Initiatives</div>
      case 2:
        return <div className="text-[#828387] text-sm">PiraShield - Anti-Piracy Search Engine</div>
      default:
        return <div className="text-[#828387] text-sm">Potion - AI Video Prospecting Platform</div>
    }
  }

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col justify-start items-center">
      {/* Sticky Navigation */}
      <Navigation />

      <div className="relative flex flex-col justify-start items-center w-full overflow-x-hidden">
        {/* Main container with proper margins */}
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">
          <div className="self-stretch pt-[9px] border-b border-[rgba(55,50,47,0.06)] flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-[66px] relative z-10">
            {/* Hero Section */}
            <div className="pt-8 sm:pt-10 md:pt-12 lg:pt-16 pb-8 sm:pb-12 md:pb-16 flex flex-col justify-start items-center px-4 sm:px-6 md:px-8 lg:px-0 w-full">
              {/* Two Column Layout */}
              <div className="w-full max-w-[1060px] flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-16 items-center">
                {/* Left Column - Image */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end p-8">
                  <div className="w-full max-w-[400px] md:max-w-none aspect-square relative rounded-2xl overflow-hidden shadow-[0px_8px_24px_rgba(55,50,47,0.12)]">
                    <Image
                      src="/1-hero-headshot.jpeg"
                      alt={site.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Column - Content */}
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <h1 className="text-[#37322F] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[64px] font-semibold leading-[1.1] font-['Times_New_Roman',serif]">
                      {hero.headline}
                    </h1>
                    <p className="text-[rgba(55,50,47,0.80)] text-base sm:text-lg md:text-xl leading-[1.5] font-sans font-medium">
                      {hero.description}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <div className="flex justify-start">
                    <Link href="/contact">
                      <div className="h-11 md:h-12 px-8 md:px-10 py-2 relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
                        <div className="w-32 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                        <div className="flex flex-col justify-center text-white text-sm md:text-[15px] font-medium leading-5 font-sans">
                          {hero.cta.primary}
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof Section */}
            <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
              <div className="self-stretch px-4 sm:px-6 md:px-24 py-8 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
                <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
                  <Badge
                    icon={
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="3" width="4" height="6" stroke="#37322F" strokeWidth="1" fill="none" />
                        <rect x="7" y="1" width="4" height="8" stroke="#37322F" strokeWidth="1" fill="none" />
                        <rect x="2" y="4" width="1" height="1" fill="#37322F" />
                        <rect x="3.5" y="4" width="1" height="1" fill="#37322F" />
                        <rect x="2" y="5.5" width="1" height="1" fill="#37322F" />
                        <rect x="3.5" y="5.5" width="1" height="1" fill="#37322F" />
                        <rect x="8" y="2" width="1" height="1" fill="#37322F" />
                        <rect x="9.5" y="2" width="1" height="1" fill="#37322F" />
                        <rect x="8" y="3.5" width="1" height="1" fill="#37322F" />
                        <rect x="9.5" y="3.5" width="1" height="1" fill="#37322F" />
                        <rect x="8" y="5" width="1" height="1" fill="#37322F" />
                        <rect x="9.5" y="5" width="1" height="1" fill="#37322F" />
                      </svg>
                    }
                    text={trustedBy.badge}
                  />
                  <div className="w-full max-w-[472.55px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
                    {trustedBy.headline}
                  </div>
                  <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                    {trustedBy.description}
                  </div>
                </div>
              </div>

              {/* Bento Grid Content */}
              <div className="self-stretch flex justify-center items-start">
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

                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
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
                          <h3 className="text-[rgba(55,50,47,0.80)] text-lg sm:text-xl">
                            {item.title}
                          </h3>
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

              {/* Logo Grid */}
              <div className="self-stretch flex justify-center items-start">
                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Left decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
                  {/* Logo Grid - Companies and Brands */}
                  {[
                    { name: "Google", icon: "/2-1-google.svg" },
                    { name: "Potion", icon: "/2-2-potion.webp" },
                    { name: "Knit Health", icon: "/2-3-knit.jpg" },
                    { name: "Endurance", icon: "/2-4-endurance.png" },
                    { name: "Bubbles", icon: "/2-5-bubbles.png" },
                    { name: "PiraShield", icon: "/2-6-pirashield.jpeg" },
                  ].map((company, index) => {
                    const isMobileFirstColumn = index % 2 === 0
                    const isMobileLastColumn = index % 2 === 1
                    const isDesktopFirstColumn = index % 4 === 0
                    const isDesktopLastColumn = index % 4 === 3
                    const isMobileBottomRow = index >= 6
                    const isDesktopTopRow = index < 4
                    const isDesktopBottomRow = index >= 4

                    return (
                      <div
                        key={index}
                        className={`
                          h-24 xs:h-28 sm:h-32 md:h-36 lg:h-40 flex justify-center items-center gap-1 xs:gap-2 sm:gap-3
                        `}
                      >
                        <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 relative shadow-[0px_-4px_8px_rgba(255,255,255,0.64)_inset] overflow-hidden rounded-sm">
                          <img src={company.icon} alt={company.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="text-center flex justify-center flex-col text-[#37322F] text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-tight md:leading-9 font-sans">
                          {company.name}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Right decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
              
            </div>

            {/* Testimonials Section */}
            <TestimonialsSection />

            {/* Pricing Section */}
            <PricingSection />

            {/* FAQ Section */}
            <FAQSection />

            {/* CTA Section */}
            <CTASection />

            {/* Media Section */}
            <MediaSection />

            {/* Awards Section */}
            <AwardsSection />

            {/* CTA Section */}
            <CTASection />

            {/* Footer Section */}
            <FooterSection />
          </div>
        </div>
      </div>
    </div>
  )
}

// FeatureCard component definition inline to fix import error
function FeatureCard({
  title,
  description,
  isActive,
  progress,
  onClick,
}: {
  title: string
  description: string
  isActive: boolean
  progress: number
  onClick: () => void
}) {
  return (
    <div
      className={`w-full md:flex-1 self-stretch px-6 py-5 overflow-hidden flex flex-col justify-start items-start gap-2 cursor-pointer relative border-b md:border-b-0 last:border-b-0 ${isActive
          ? "bg-white shadow-[0px_0px_0px_0.75px_#E0DEDB_inset]"
          : "border-l-0 border-r-0 md:border border-[#E0DEDB]/80"
        }`}
      onClick={onClick}
    >
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-0.5 bg-[rgba(50,45,43,0.08)]">
          <div
            className="h-full bg-[#322D2B] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="self-stretch flex justify-center flex-col text-[#49423D] text-sm md:text-sm font-semibold leading-6 md:leading-6 font-sans">
        {title}
      </div>
      <div className="self-stretch text-[#605A57] text-[13px] md:text-[13px] font-normal leading-[22px] md:leading-[22px] font-sans">
        {description}
      </div>
    </div>
  )
}
