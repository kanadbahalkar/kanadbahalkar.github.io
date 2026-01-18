"use client"

export default function UniqueVisitors() {
  // Placeholder data - will be populated with Google Analytics
  const visitorsData = {
    currentMonth: {
      total: 1234,
      change: "+23%",
      isIncrease: true,
    },
    previousMonth: 1003,
    dailyData: [
      { date: "Nov 1", visitors: 45 },
      { date: "Nov 2", visitors: 52 },
      { date: "Nov 3", visitors: 38 },
      { date: "Nov 4", visitors: 61 },
      { date: "Nov 5", visitors: 55 },
      { date: "Nov 6", visitors: 48 },
      { date: "Nov 7", visitors: 42 },
    ],
    trafficSources: [
      { source: "Direct", visitors: 540, percentage: 44 },
      { source: "Organic Search", visitors: 370, percentage: 30 },
      { source: "Social Media", visitors: 222, percentage: 18 },
      { source: "Referral", visitors: 102, percentage: 8 },
    ],
    devices: [
      { type: "Desktop", visitors: 741, percentage: 60 },
      { type: "Mobile", visitors: 395, percentage: 32 },
      { type: "Tablet", visitors: 98, percentage: 8 },
    ],
  }

  return (
    <div className="bg-white rounded-xl border border-[rgba(55,50,47,0.12)] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[#37322F] text-2xl font-semibold font-sans">
            Monthly Unique Visitors
          </h2>
          <p className="text-[#605A57] text-sm">
            Visitor trends and traffic sources
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-blue-900 font-medium uppercase tracking-wide">
                This Month
              </div>
              <div className="text-4xl font-semibold text-[#37322F] font-serif">
                {visitorsData.currentMonth.total.toLocaleString()}
              </div>
              <div className={`text-sm font-medium ${visitorsData.currentMonth.isIncrease ? 'text-green-600' : 'text-red-600'}`}>
                {visitorsData.currentMonth.change} vs last month
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                Previous Month
              </div>
              <div className="text-4xl font-semibold text-[#37322F] font-serif">
                {visitorsData.previousMonth.toLocaleString()}
              </div>
              <div className="text-sm text-[#605A57]">
                Baseline comparison
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                Daily Average
              </div>
              <div className="text-4xl font-semibold text-[#37322F] font-serif">
                {Math.round(visitorsData.currentMonth.total / 30)}
              </div>
              <div className="text-sm text-[#605A57]">
                Per day this month
              </div>
            </div>
          </div>
        </div>

        {/* Simple Bar Chart - Last 7 Days */}
        <div>
          <h3 className="text-lg font-semibold text-[#37322F] mb-4">Last 7 Days</h3>
          <div className="flex items-end gap-2 h-40">
            {visitorsData.dailyData.map((day, index) => {
              const maxVisitors = Math.max(...visitorsData.dailyData.map(d => d.visitors))
              const height = (day.visitors / maxVisitors) * 100
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="text-xs font-medium text-[#37322F]">{day.visitors}</div>
                  <div 
                    className="w-full bg-[#37322F] rounded-t transition-all hover:bg-[#FF8000]"
                    style={{ height: `${height}%` }}
                  ></div>
                  <div className="text-xs text-[#847971]">{day.date}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Traffic Sources & Devices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Traffic Sources */}
          <div>
            <h3 className="text-lg font-semibold text-[#37322F] mb-4">Traffic Sources</h3>
            <div className="flex flex-col gap-3">
              {visitorsData.trafficSources.map((source, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-[#37322F] font-medium">{source.source}</span>
                      <span className="text-sm text-[#605A57]">{source.visitors}</span>
                    </div>
                    <div className="w-full h-2 bg-[#F7F5F3] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#37322F]"
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-xs text-[#847971] w-12 text-right">{source.percentage}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Breakdown */}
          <div>
            <h3 className="text-lg font-semibold text-[#37322F] mb-4">Device Breakdown</h3>
            <div className="flex flex-col gap-3">
              {visitorsData.devices.map((device, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-[#37322F] font-medium">{device.type}</span>
                      <span className="text-sm text-[#605A57]">{device.visitors}</span>
                    </div>
                    <div className="w-full h-2 bg-[#F7F5F3] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#FF8000]"
                        style={{ width: `${device.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-xs text-[#847971] w-12 text-right">{device.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Note */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Placeholder Data:</span> Connect Google Analytics 4 to see real visitor data.
            Set NEXT_PUBLIC_GA_MEASUREMENT_ID in your environment variables.
          </p>
        </div>
      </div>
    </div>
  )
}

