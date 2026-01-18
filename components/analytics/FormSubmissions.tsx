"use client"

export default function FormSubmissions() {
  // Placeholder data - will be populated with Google Analytics events
  const submissionsData = {
    total: 47,
    thisMonth: 12,
    lastMonth: 9,
    growthRate: "+33%",
    conversionRate: "1.2%",
  }

  const recentSubmissions = [
    {
      date: "Nov 4, 2025 10:23 AM",
      service: "Fractional CPO",
      name: "John Smith",
      company: "TechCorp Inc.",
      status: "new",
    },
    {
      date: "Nov 3, 2025 3:45 PM",
      service: "Advisory",
      name: "Sarah Johnson",
      company: "StartupAI",
      status: "contacted",
    },
    {
      date: "Nov 3, 2025 11:12 AM",
      service: "Workshops & Training",
      name: "Michael Chen",
      company: "ProductLabs",
      status: "contacted",
    },
    {
      date: "Nov 2, 2025 2:30 PM",
      service: "Fractional CPO",
      name: "Emily Davis",
      company: "InnovateCo",
      status: "contacted",
    },
    {
      date: "Nov 1, 2025 4:55 PM",
      service: "Advisory",
      name: "David Wilson",
      company: "FutureAI Labs",
      status: "completed",
    },
  ]

  const serviceBreakdown = [
    { service: "Fractional CPO", count: 18, percentage: 38 },
    { service: "Advisory", count: 16, percentage: 34 },
    { service: "Workshops & Training", count: 13, percentage: 28 },
  ]

  const monthlyTrend = [
    { month: "May", count: 8 },
    { month: "Jun", count: 6 },
    { month: "Jul", count: 10 },
    { month: "Aug", count: 7 },
    { month: "Sep", count: 9 },
    { month: "Oct", count: 9 },
    { month: "Nov", count: 12 },
  ]

  const maxCount = Math.max(...monthlyTrend.map(m => m.count))

  return (
    <div className="bg-white rounded-xl border border-[rgba(55,50,47,0.12)] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[#37322F] text-2xl font-semibold font-sans">
            Contact Form Submissions
          </h2>
          <p className="text-[#605A57] text-sm">
            Track leads and inquiries from the contact form
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <div className="text-xs text-green-900 font-medium uppercase tracking-wide mb-1">
              This Month
            </div>
            <div className="text-4xl font-semibold text-[#37322F] font-serif">
              {submissionsData.thisMonth}
            </div>
            <div className="text-sm text-green-600 font-medium">
              {submissionsData.growthRate} growth
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Total All Time
            </div>
            <div className="text-4xl font-semibold text-[#37322F] font-serif">
              {submissionsData.total}
            </div>
            <div className="text-sm text-[#605A57]">
              Since launch
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Last Month
            </div>
            <div className="text-4xl font-semibold text-[#37322F] font-serif">
              {submissionsData.lastMonth}
            </div>
            <div className="text-sm text-[#605A57]">
              October 2025
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Conversion Rate
            </div>
            <div className="text-4xl font-semibold text-[#37322F] font-serif">
              {submissionsData.conversionRate}
            </div>
            <div className="text-sm text-[#605A57]">
              Visitor to lead
            </div>
          </div>
        </div>

        {/* Monthly Trend Chart */}
        <div>
          <h3 className="text-lg font-semibold text-[#37322F] mb-4">Monthly Trend</h3>
          <div className="flex items-end gap-2 h-40">
            {monthlyTrend.map((month, index) => {
              const height = (month.count / maxCount) * 100
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="text-xs font-medium text-[#37322F]">{month.count}</div>
                  <div 
                    className="w-full bg-[#37322F] rounded-t transition-all hover:bg-[#FF8000]"
                    style={{ height: `${height}%` }}
                  ></div>
                  <div className="text-xs text-[#847971]">{month.month}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Service Breakdown */}
        <div>
          <h3 className="text-lg font-semibold text-[#37322F] mb-4">Service Interest Breakdown</h3>
          <div className="flex flex-col gap-3">
            {serviceBreakdown.map((service, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-[#37322F] font-medium">{service.service}</span>
                    <span className="text-sm text-[#605A57]">{service.count} inquiries</span>
                  </div>
                  <div className="w-full h-2 bg-[#F7F5F3] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#37322F] to-[#FF8000]"
                      style={{ width: `${service.percentage}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-xs text-[#847971] w-12 text-right">{service.percentage}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Submissions Table */}
        <div>
          <h3 className="text-lg font-semibold text-[#37322F] mb-4">Recent Submissions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-[rgba(55,50,47,0.12)]">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Service</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F] hidden md:table-cell">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F] hidden lg:table-cell">Company</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#37322F]">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentSubmissions.map((submission, index) => (
                  <tr 
                    key={index}
                    className="border-b border-[rgba(55,50,47,0.08)] hover:bg-[#F7F5F3] transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="text-sm text-[#605A57]">{submission.date}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-[#37322F]">{submission.service}</span>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <span className="text-sm text-[#605A57]">{submission.name}</span>
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell">
                      <span className="text-sm text-[#605A57]">{submission.company}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        submission.status === "new" 
                          ? "bg-blue-100 text-blue-800" 
                          : submission.status === "contacted"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}>
                        {submission.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Note */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Placeholder Data:</span> Form submissions are tracked via Google Analytics events.
            Actual submission data will be captured when the contact form is integrated with GA4.
          </p>
        </div>
      </div>
    </div>
  )
}

