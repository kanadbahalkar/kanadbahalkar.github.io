export default function FooterSection() {
  return (
    <div className="w-full pb-8 flex flex-col justify-start items-start">
      {/* Main Footer Content */}
      <div className="self-stretch h-auto flex flex-col md:flex-row justify-between items-stretch pr-0 pt-0">
        <div className="h-auto p-4 md:p-8 flex flex-col justify-start items-start gap-4">
          {/* Brand Section */}
          <div className="text-center text-[#49423D] text-xl font-semibold leading-4 font-sans">Kanad Bahalkar</div>
          <div className="text-[rgba(73,66,61,0.90)] text-sm font-medium leading-[18px] font-sans">
            Fractional CPO | AI & Product Leadership
          </div>
          <div className="text-[rgba(73,66,61,0.70)] text-sm font-medium leading-4 font-sans">
            © 2025 Kanad Bahalkar. All rights reserved.
          </div>
        </div>

        {/* Navigation Links */}
        <div className="self-stretch p-4 md:p-8 flex flex-col sm:flex-row flex-wrap justify-start sm:justify-between items-start gap-6 md:gap-8">
          {/* Services Column */}
          <div className="flex flex-col justify-start items-start gap-3 flex-1 min-w-[120px]">
            <div className="flex flex-col justify-end items-start gap-2">
              <div className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Wall of Love
              </div>
              <div className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Media Coverage
              </div>
            </div>
          </div>

          {/* Connect Column */}
          <div className="flex flex-col justify-start items-start gap-3 flex-1 min-w-[120px]">
            <div className="flex flex-col justify-center items-center gap-2">
              <div className="self-stretch text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Get in Touch
              </div>
              <div className="self-stretch text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                LinkedIn
              </div>              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
