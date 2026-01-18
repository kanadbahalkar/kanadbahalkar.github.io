"use client"

export default function SitemapView() {
  // Site structure - all main pages and sections
  const siteStructure = [
    {
      page: "Home",
      path: "/",
      sections: [
        "Hero",
        "Trusted By",
        "Case Studies",
        "Media",
        "Awards",
        "Blog",
        "Expertise Areas",
        "Testimonials",
        "Services",
        "FAQ",
        "CTA",
      ],
      status: "active",
    },
    {
      page: "Wall of Love",
      path: "/wall-of-love",
      sections: [
        "User Impact (4 cards)",
        "Customer Testimonials (64 cards)",
        "Coworker Endorsements (16 cards)",
      ],
      status: "active",
    },
    {
      page: "Media",
      path: "/media",
      sections: [
        "Public Speaking (4 cards)",
        "Podcasts (8 cards)",
        "Media Coverage (8 cards)",
      ],
      status: "active",
    },
    {
      page: "Awards",
      path: "/awards",
      sections: ["Awards & Recognition (4 cards)"],
      status: "active",
    },
    {
      page: "Metrics",
      path: "/metrics",
      sections: [
        "Potion Impact (4 cards)",
        "Google Impact (4 cards)",
        "Knit Health Impact (4 cards)",
        "Endurance Impact (4 cards)",
      ],
      status: "active",
    },
    {
      page: "Contact",
      path: "/contact",
      sections: ["Contact Form", "Alternative Contact Methods"],
      status: "active",
    },
    {
      page: "Analytics Dashboard",
      path: "/analytics",
      sections: [
        "Performance Metrics",
        "Unique Visitors",
        "Sitemap",
        "Page Time Metrics",
        "Form Submissions",
      ],
      status: "active",
    },
    {
      page: "Analytics Login",
      path: "/analytics/login",
      sections: ["Admin Login"],
      status: "active",
    },
  ]

  return (
    <div className="bg-white rounded-xl border border-[rgba(55,50,47,0.12)] p-6 md:p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[#37322F] text-2xl font-semibold font-sans">
            Website Structure (Sitemap)
          </h2>
          <p className="text-[#605A57] text-sm">
            Complete overview of all pages and sections on the website
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Total Pages
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              {siteStructure.length}
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Public Pages
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              {siteStructure.filter(p => !p.path.includes("analytics")).length}
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Admin Pages
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              {siteStructure.filter(p => p.path.includes("analytics")).length}
            </div>
          </div>
          <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)]">
            <div className="text-xs text-[#847971] font-medium uppercase tracking-wide mb-1">
              Total Sections
            </div>
            <div className="text-3xl font-semibold text-[#37322F] font-serif">
              {siteStructure.reduce((acc, p) => acc + p.sections.length, 0)}
            </div>
          </div>
        </div>

        {/* Site Structure Tree */}
        <div className="flex flex-col gap-4">
          {siteStructure.map((page, pageIndex) => (
            <div 
              key={pageIndex}
              className="p-4 bg-[#F7F5F3] rounded-lg border border-[rgba(55,50,47,0.08)] hover:border-[rgba(55,50,47,0.20)] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#37322F] rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M14 2V8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-[#37322F] text-lg font-semibold">{page.page}</h3>
                    <p className="text-sm text-[#605A57] font-mono">{page.path}</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  {page.status}
                </div>
              </div>
              
              {/* Sections */}
              <div className="ml-11 flex flex-col gap-2">
                <div className="text-xs text-[#847971] font-medium uppercase tracking-wide">
                  Sections ({page.sections.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {page.sections.map((section, sectionIndex) => (
                    <div 
                      key={sectionIndex}
                      className="px-3 py-2 bg-white rounded border border-[rgba(55,50,47,0.12)] text-sm text-[#37322F]"
                    >
                      {section}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Generate Sitemap Button */}
        <div className="flex justify-center pt-4">
          <button className="px-6 py-3 bg-[#37322F] text-white rounded-full text-sm font-medium hover:bg-[#2A2520] transition-colors">
            Generate XML Sitemap
          </button>
        </div>
      </div>
    </div>
  )
}

