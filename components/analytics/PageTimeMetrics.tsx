"use client"

export default function PageTimeMetrics() {
  // Placeholder data - will be populated with Google Analytics
  const pageTimeData = [
    {
      page: "Home",
      path: "/",
      avgTime: "3:24",
      avgTimeSeconds: 204,
      bounceRate: "32%",
      pageViews: 5432,
      uniqueVisitors: 3421,
    },
    {
      page: "Wall of Love",
      path: "/wall-of-love",
      avgTime: "4:12",
      avgTimeSeconds: 252,
      bounceRate: "28%",
      pageViews: 2145,
      uniqueVisitors: 1876,
    },
    {
      page: "Media",
      path: "/media",
      avgTime: "2:48",
      avgTimeSeconds: 168,
      bounceRate: "35%",
      pageViews: 1234,
      uniqueVisitors: 987,
    },
    {
      page: "Awards",
      path: "/awards",
      avgTime: "2:15",
      avgTimeSeconds: 135,
      bounceRate: "38%",
      pageViews: 876,
      uniqueVisitors: 654,
    },
    {
      page: "Metrics",
      path: "/metrics",
      avgTime: "3:45",
      avgTimeSeconds: 225,
      bounceRate: "25%",
      pageViews: 1567,
      uniqueVisitors: 1234,
    },
    {
      page: "Contact",
      path: "/contact",
      avgTime: "1:52",
      avgTimeSeconds: 112,
      bounceRate: "18%",
      pageViews: 987,
      uniqueVisitors: 876,
    },
  ]

  // Calculate max time for bar chart
  const maxTime = Math.max(...pageTimeData.map(p => p.avgTimeSeconds))

  // Get engagement level based on time spent
  const getEngagementLevel = (seconds: number) => {
    if (seconds >= 180) return { label: "High", color: "bg-green-500" }
    if (seconds >= 120) return { label: "Medium", color: "bg-yellow-500" }
    return { label: "Low", color: "bg-orange-500" }
  }

  return (
    <div className="bg-white rounded-xl border border-[rgba(55,50,47,0.12)] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[#37322F] text-2xl font-semibold font-sans">
            Time Spent on Each Page
          </h2>
          <p className="text-[#605A57] text-sm">
            Average time visitors spend on each page and engagement metrics
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <div className="text-xs text-purple-900 font-medium uppercase tracking-wide mb-1">
              Average Time
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              2:56
            </div>
            <div className="text-sm text-[#605A57]">
              Across all pages
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Highest Engagement
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              4:12
            </div>
            <div className="text-sm text-[#605A57]">
              Wall of Love page
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Total Page Views
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              {pageTimeData.reduce((acc, p) => acc + p.pageViews, 0).toLocaleString()}
            </div>
            <div className="text-sm text-[#605A57]">
              This month
            </div>
          </div>
        </div>

        {/* Page Time Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[rgba(55,50,47,0.12)]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Page</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Avg Time</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Engagement</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F] hidden sm:table-cell">Bounce Rate</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F] hidden md:table-cell">Page Views</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F] hidden lg:table-cell">Unique Visitors</th>
              </tr>
            </thead>
            <tbody>
              {pageTimeData.map((page, index) => {
                const engagement = getEngagementLevel(page.avgTimeSeconds)
                const barWidth = (page.avgTimeSeconds / maxTime) * 100
                
                return (
                  <tr 
                    key={index}
                    className="border-b border-[rgba(55,50,47,0.08)] hover:bg-[#F7F5F3] transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-[#37322F]">{page.page}</span>
                        <span className="text-xs text-[#605A57] font-mono">{page.path}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-[#37322F]">{page.avgTime}</span>
                        <div className="w-24 h-1.5 bg-[#F7F5F3] rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${engagement.color}`}
                            style={{ width: `${barWidth}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        engagement.label === "High" 
                          ? "bg-green-100 text-green-800" 
                          : engagement.label === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-orange-100 text-orange-800"
                      }`}>
                        {engagement.label}
                      </span>
                    </td>
                    <td className="py-4 px-4 hidden sm:table-cell">
                      <span className="text-sm text-[#605A57]">{page.bounceRate}</span>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <span className="text-sm text-[#605A57]">{page.pageViews.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell">
                      <span className="text-sm text-[#605A57]">{page.uniqueVisitors.toLocaleString()}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Info Note */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Placeholder Data:</span> Connect Google Analytics 4 to see real engagement metrics.
            Time spent data helps identify which content resonates most with your audience.
          </p>
        </div>
      </div>
    </div>
  )
}

