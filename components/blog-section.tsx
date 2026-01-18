"use client"

import type React from "react"
import Link from "next/link"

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

export default function BlogSection() {
  const blogPosts = [
    {
      title: "[Blog Post Title: AI Strategy for Early-Stage Startups]",
      excerpt: "[Brief excerpt from the blog post explaining the key concepts and insights shared in the article...]",
      readTime: "5 min read",
      date: "[Month Day, Year]",
      image: "from-blue-50 to-purple-50",
    },
    {
      title: "[Building Product Teams That Ship Fast]",
      excerpt: "[Brief excerpt about team building strategies and how to create high-performing product teams...]",
      readTime: "7 min read",
      date: "[Month Day, Year]",
      image: "from-green-50 to-teal-50",
    },
    {
      title: "[Finding Product-Market Fit in AI Products]",
      excerpt: "[Brief excerpt discussing approaches to validating AI product ideas and achieving PMF...]",
      readTime: "6 min read",
      date: "[Month Day, Year]",
      image: "from-orange-50 to-red-50",
    },
    {
      title: "[The Fractional CPO Model: When and Why]",
      excerpt: "[Brief excerpt explaining the fractional leadership model and its benefits for startups...]",
      readTime: "4 min read",
      date: "[Month Day, Year]",
      image: "from-pink-50 to-purple-50",
    },
  ]

  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      {/* Header Section */}
      <div className="self-stretch px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
          <Badge
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
                  stroke="#37322F"
                  strokeWidth="2"
                  fill="none"
                />
                <path d="M7 7H17" stroke="#37322F" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 12H17" stroke="#37322F" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 17H13" stroke="#37322F" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
            text="Insights"
          />
          <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
            Latest thoughts on product and AI
          </div>
          <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
            Articles, essays, and reflections on building AI products,
            <br />
            leading teams, and navigating the startup journey.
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
          {blogPosts.map((post, index) => {
            const isTopRow = index < 2
            const isLeftColumn = index % 2 === 0
            
            return (
              <div
                key={index}
                className={`
                  p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6
                  ${isTopRow ? 'border-b' : ''} 
                  ${isLeftColumn ? 'border-r-0 md:border-r' : ''} 
                  border-[rgba(55,50,47,0.12)]
                `}
              >
                {/* Featured Image */}
                <div className={`w-full h-[200px] sm:h-[250px] md:h-[300px] bg-gradient-to-br ${post.image} rounded-lg flex items-center justify-center`}>
                  <div className="text-center p-4">
                    <div className="text-sm font-medium text-[#37322F]">[Featured Image]</div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#847971]">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">
                    {post.title}
                  </h3>
                  <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-2">
                    <span className="text-sm text-[#FF8000] font-semibold hover:underline cursor-pointer">Read more →</span>
                  </div>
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
        <Link href="/blog">
          <div className="px-8 py-3 bg-white border-2 border-[#37322F] rounded-full hover:bg-[#37322F] hover:text-white transition-all duration-300 cursor-pointer">
            <span className="text-sm font-medium font-sans">See All Posts</span>
          </div>
        </Link>
      </div>
    </div>
  )
}

