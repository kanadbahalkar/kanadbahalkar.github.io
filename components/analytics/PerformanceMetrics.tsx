"use client"

export default function PerformanceMetrics() {
  // Placeholder data - will be populated with real metrics
  const performanceData = {
    lazyLoadingEnabled: true,
    totalImages: 47,
    imagesWithLazyLoad: 45,
    coreWebVitals: {
      lcp: "2.1s", // Largest Contentful Paint
      fid: "45ms", // First Input Delay
      cls: "0.05", // Cumulative Layout Shift
    },
    pageLoadTime: "1.8s",
  }

  return (
    <div className="bg-white rounded-xl border border-[rgba(55,50,47,0.12)] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[#37322F] text-2xl font-semibold font-sans">
            Performance Metrics
          </h2>
          <p className="text-[#605A57] text-sm">
            Website performance indicators and Core Web Vitals
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Lazy Loading Status */}
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                Lazy Loading
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${performanceData.lazyLoadingEnabled ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <div className="text-2xl font-semibold text-[#37322F] font-serif">
                  {performanceData.lazyLoadingEnabled ? 'Enabled' : 'Disabled'}
                </div>
              </div>
              <div className="text-xs text-[#605A57]">
                {performanceData.imagesWithLazyLoad}/{performanceData.totalImages} images
              </div>
            </div>
          </div>

          {/* LCP */}
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                LCP (Largest Contentful Paint)
              </div>
              <div className="text-3xl font-semibold text-[#37322F] font-serif">
                {performanceData.coreWebVitals.lcp}
              </div>
              <div className="text-xs text-green-600 font-medium">
                ✓ Good (&lt; 2.5s)
              </div>
            </div>
          </div>

          {/* FID */}
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                FID (First Input Delay)
              </div>
              <div className="text-3xl font-semibold text-[#37322F] font-serif">
                {performanceData.coreWebVitals.fid}
              </div>
              <div className="text-xs text-green-600 font-medium">
                ✓ Good (&lt; 100ms)
              </div>
            </div>
          </div>

          {/* CLS */}
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                CLS (Cumulative Layout Shift)
              </div>
              <div className="text-3xl font-semibold text-[#37322F] font-serif">
                {performanceData.coreWebVitals.cls}
              </div>
              <div className="text-xs text-green-600 font-medium">
                ✓ Good (&lt; 0.1)
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Note:</span> Core Web Vitals data is collected from real user interactions.
            Connect Google Analytics for live data. Current values are placeholders.
          </p>
        </div>
      </div>
    </div>
  )
}

