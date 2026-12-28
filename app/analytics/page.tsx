"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { isAuthenticated, clearSession, getSessionTimeRemaining } from "@/lib/auth"
import PerformanceMetrics from "@/components/analytics/PerformanceMetrics"
import UniqueVisitors from "@/components/analytics/UniqueVisitors"
import SitemapView from "@/components/analytics/SitemapView"
import PageTimeMetrics from "@/components/analytics/PageTimeMetrics"
import FormSubmissions from "@/components/analytics/FormSubmissions"

export default function AnalyticsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [sessionTime, setSessionTime] = useState(0)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      router.push("/analytics/login")
      return
    }
    
    setIsLoading(false)
    setSessionTime(getSessionTimeRemaining())

    // Update session time every minute
    const interval = setInterval(() => {
      const remaining = getSessionTimeRemaining()
      if (remaining === 0) {
        handleLogout()
      } else {
        setSessionTime(remaining)
      }
    }, 60000) // 1 minute

    return () => clearInterval(interval)
  }, [router])

  const handleLogout = () => {
    clearSession()
    router.push("/analytics/login")
  }

  const handleRefresh = () => {
    setLastRefresh(new Date())
    // Trigger refresh for all components
    window.dispatchEvent(new Event("analytics-refresh"))
  }

  if (isLoading) {
    return (
      <div className="w-full min-h-screen relative bg-[#F7F5F3] flex items-center justify-center">
        <div className="text-[#37322F] text-lg font-medium">Loading...</div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] overflow-x-hidden flex flex-col">
      {/* Sticky Navigation */}
      <div className="site"><Navigation /></div>
      
      {/* Page Header */}
      <div className="w-full border-b border-[rgba(55,50,47,0.12)] bg-white/50 backdrop-blur-sm">
        <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-[#37322F] text-lg md:text-xl font-semibold font-sans">
              Analytics Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Session Timer */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-[rgba(55,50,47,0.12)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="#37322F" strokeWidth="2" />
                <path d="M12 6V12L16 14" stroke="#37322F" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-xs text-[#605A57] font-medium">{sessionTime}m left</span>
            </div>
            
            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              className="p-2 bg-white rounded-full border border-[rgba(55,50,47,0.12)] hover:bg-gray-50 transition-colors"
              title="Refresh data"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21.5 2V8M21.5 8H15.5M21.5 8L18 4.5C16.8 3.3 15.3 2.4 13.6 2C9.4 0.9 5.2 3.2 3.7 7.2C2.2 11.2 4 15.8 7.8 17.8C11.6 19.8 16.2 18.7 18.7 15.5"
                  stroke="#37322F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-[#37322F] text-white rounded-full text-sm font-medium hover:bg-[#2A2520] transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 py-8">
        {/* Last Refresh Info */}
        <div className="mb-6 text-sm text-[#605A57]">
          Last updated: {lastRefresh.toLocaleString()}
        </div>

        {/* Analytics Sections */}
        <div className="flex flex-col gap-8">
          {/* Section 1: Performance Metrics */}
          <PerformanceMetrics />

          {/* Section 2: Unique Visitors */}
          <UniqueVisitors />

          {/* Section 3: Website Sitemap */}
          <SitemapView />

          {/* Section 4: Page Time Metrics */}
          <PageTimeMetrics />

          {/* Section 5: Form Submissions */}
          <FormSubmissions />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full border-t border-[rgba(55,50,47,0.12)] py-6 text-center">
        <p className="text-sm text-[#605A57]">
          Analytics Dashboard • Admin Only • Data updates every 30 seconds
        </p>
      </div>
    </div>
  )
}

