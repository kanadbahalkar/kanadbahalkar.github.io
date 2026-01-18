"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { logFormSubmission } from "@/lib/analytics"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Track form submission with Google Analytics
    logFormSubmission("Contact Form", formData.service || "Not specified")
    
    // TODO: Integrate with email service or form backend
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      })
    }, 3000)
  }

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <div className="flex-1 w-full max-w-[1060px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Form */}
          <div className="flex flex-col gap-8">
            <div className="w-full max-w-[600px] lg:w-[600px] flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-['Times_New_Roman',serif] tracking-tight">
              Let's work together
            </div>
            <div className="self-stretch text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
              Whether you need strategic guidance or hands-on product leadership, I'd love to hear about your challenges and explore how we can collaborate.
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[#37322F] text-sm font-semibold font-sans">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-[rgba(55,50,47,0.20)] rounded-lg text-[#37322F] text-base font-sans focus:outline-none focus:border-[#37322F] focus:ring-2 focus:ring-[rgba(55,50,47,0.10)] transition-all"
                  placeholder="Your full name"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[#37322F] text-sm font-semibold font-sans">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-[rgba(55,50,47,0.20)] rounded-lg text-[#37322F] text-base font-sans focus:outline-none focus:border-[#37322F] focus:ring-2 focus:ring-[rgba(55,50,47,0.10)] transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Company Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="text-[#37322F] text-sm font-semibold font-sans">
                  Company/Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[rgba(55,50,47,0.20)] rounded-lg text-[#37322F] text-base font-sans focus:outline-none focus:border-[#37322F] focus:ring-2 focus:ring-[rgba(55,50,47,0.10)] transition-all"
                  placeholder="Your company name"
                />
              </div>

              {/* Service Dropdown */}
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-[#37322F] text-sm font-semibold font-sans">
                  Service Interested In
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[rgba(55,50,47,0.20)] rounded-lg text-[#37322F] text-base font-sans focus:outline-none focus:border-[#37322F] focus:ring-2 focus:ring-[rgba(55,50,47,0.10)] transition-all"
                >
                  <option value="">Select a service</option>
                  <option value="advisory">Advisory</option>
                  <option value="fractional-cpo">Fractional CPO</option>
                  <option value="workshops">Workshops & Training</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[#37322F] text-sm font-semibold font-sans">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white border border-[rgba(55,50,47,0.20)] rounded-lg text-[#37322F] text-base font-sans focus:outline-none focus:border-[#37322F] focus:ring-2 focus:ring-[rgba(55,50,47,0.10)] transition-all resize-none"
                  placeholder="Tell me about your project, challenges, or how I can help..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#37322F] text-white rounded-full font-semibold text-base hover:bg-[#2A2520] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>

              {/* Success Message */}
              {isSubmitted && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm font-medium text-center">
                    Thank you! Your message has been sent successfully. I'll get back to you soon.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Right Column - Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 p-8 bg-white rounded-2xl shadow-lg">
              <h3 className="text-[#37322F] text-2xl font-semibold font-sans">
                Alternative Contact Methods
              </h3>
              
              <div className="flex flex-col gap-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 flex-shrink-0 mt-1">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                        fill="#37322F"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#37322F]">Email</span>
                    <a href="mailto:info@kanadbahalkar.com" className="text-[#FF8000] hover:underline">
                      info@kanadbahalkar.com
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 flex-shrink-0 mt-1">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"
                        fill="#37322F"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#37322F]">LinkedIn</span>
                    <a href="https://linkedin.com/in/kanadbahalkar" target="_blank" rel="noopener noreferrer" className="text-[#FF8000] hover:underline">
                      /in/kanadbahalkar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time Notice */}
            <div className="p-6 bg-[rgba(255,128,0,0.10)] border border-[rgba(255,128,0,0.20)] rounded-xl">
              <p className="text-[#37322F] text-sm leading-relaxed">
                <span className="font-semibold">Expected response time:</span> I typically respond within 24-48 hours during weekdays. For urgent inquiries, please mention that in your message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

