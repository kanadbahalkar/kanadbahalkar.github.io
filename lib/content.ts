/**
 * Content management utilities
 * Provides type-safe access to the centralized text-content.json CMS
 */

import contentData from "@/content/text-content.json"

// Type definitions for better autocomplete and type safety
export type HeroContent = typeof contentData.home.hero
export type ServiceContent = typeof contentData.home.services.offerings[0]
export type TestimonialContent = typeof contentData.home.testimonials.items[0]
export type FAQItem = typeof contentData.home.faq.questions[0]
export type ExpertiseArea = typeof contentData.home.expertise.areas[0]
export type CaseStudy = typeof contentData.home.caseStudies.projects[0]

/**
 * Get site-wide information
 */
export function getSiteInfo() {
  return contentData.site
}

/**
 * Get metadata
 */
export function getMetadata() {
  return contentData.metadata
}

// ========================================
// HOME PAGE CONTENT
// ========================================

/**
 * Get home page hero section content
 */
export function getHeroContent() {
  return contentData.home.hero
}

/**
 * Get "Trusted By" section content
 */
export function getTrustedByContent() {
  return contentData.home.trustedBy
}

/**
 * Get case studies content
 */
export function getCaseStudiesContent() {
  return contentData.home.caseStudies
}

/**
 * Get expertise areas content
 */
export function getExpertiseContent() {
  return contentData.home.expertise
}

/**
 * Get testimonials content
 */
export function getTestimonialsContent() {
  return contentData.home.testimonials
}

/**
 * Get services content
 */
export function getServicesContent() {
  return contentData.home.services
}

/**
 * Get FAQ content
 */
export function getFAQContent() {
  return contentData.home.faq
}

/**
 * Get home page CTA content
 */
export function getHomeCTAContent() {
  return contentData.home.cta
}

// ========================================
// WALL OF LOVE PAGE CONTENT
// ========================================

/**
 * Get Wall of Love hero content
 */
export function getWallOfLoveHero() {
  return contentData.wallOfLove.hero
}

/**
 * Get user impact metrics
 */
export function getUserImpactContent() {
  return contentData.wallOfLove.userImpact
}

/**
 * Get customer testimonials section content
 */
export function getCustomerTestimonialsContent() {
  return contentData.wallOfLove.customerTestimonials
}

/**
 * Get coworker endorsements section content
 */
export function getCoworkerEndorsementsContent() {
  return contentData.wallOfLove.coworkerEndorsements
}

// ========================================
// MEDIA PAGE CONTENT
// ========================================

/**
 * Get Media page hero content
 */
export function getMediaHero() {
  return contentData.media.hero
}

/**
 * Get public speaking section content
 */
export function getPublicSpeakingContent() {
  return contentData.media.publicSpeaking
}

/**
 * Get podcasts section content
 */
export function getPodcastsContent() {
  return contentData.media.podcasts
}

/**
 * Get media coverage section content
 */
export function getMediaCoverageContent() {
  return contentData.media.mediaCoverage
}

/**
 * Get media items for display (combined items from all media types)
 */
export function getMediaItems() {
  return contentData.media.items || []
}

// ========================================
// AWARDS PAGE CONTENT
// ========================================

/**
 * Get Awards page hero content
 */
export function getAwardsHero() {
  return contentData.awards.hero
}

/**
 * Get awards section content
 */
export function getAwardsContent() {
  return contentData.awards.items
}

/**
 * Get awards items for display
 */
export function getAwardsItems() {
  return contentData.awards.items.items || []
}

// ========================================
// METRICS PAGE CONTENT
// ========================================

/**
 * Get Metrics page hero content
 */
export function getMetricsHero() {
  return contentData.metrics.hero
}

/**
 * Get Potion metrics content
 */
export function getPotionMetrics() {
  return contentData.metrics.potion
}

/**
 * Get Google metrics content
 */
export function getGoogleMetrics() {
  return contentData.metrics.google
}

/**
 * Get Knit Health metrics content
 */
export function getKnitHealthMetrics() {
  return contentData.metrics.knitHealth
}

/**
 * Get Endurance metrics content
 */
export function getEnduranceMetrics() {
  return contentData.metrics.endurance
}

// ========================================
// CONTACT PAGE CONTENT
// ========================================

/**
 * Get Contact page hero content
 */
export function getContactHero() {
  return contentData.contact.hero
}

/**
 * Get contact form content
 */
export function getContactFormContent() {
  return contentData.contact.form
}

/**
 * Get contact sidebar content
 */
export function getContactSidebarContent() {
  return contentData.contact.sidebar
}

// ========================================
// ANALYTICS PAGE CONTENT
// ========================================

/**
 * Get Analytics login content
 */
export function getAnalyticsLoginContent() {
  return contentData.analytics.login
}

/**
 * Get Analytics dashboard content
 */
export function getAnalyticsDashboardContent() {
  return contentData.analytics.dashboard
}

// ========================================
// COMMON/SHARED CONTENT
// ========================================

/**
 * Get common button labels
 */
export function getButtonLabels() {
  return contentData.common.buttons
}

/**
 * Get common labels (badges, statuses, etc.)
 */
export function getCommonLabels() {
  return contentData.common.labels
}

/**
 * Get common placeholders
 */
export function getPlaceholders() {
  return contentData.common.placeholders
}

/**
 * Get common messages (loading, error, success)
 */
export function getCommonMessages() {
  return contentData.common.messages
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Get content for a specific page
 */
export function getPageContent(page: keyof typeof contentData) {
  if (page === "home") return contentData.home
  if (page === "wallOfLove") return contentData.wallOfLove
  if (page === "media") return contentData.media
  if (page === "awards") return contentData.awards
  if (page === "metrics") return contentData.metrics
  if (page === "contact") return contentData.contact
  if (page === "analytics") return contentData.analytics
  if (page === "common") return contentData.common
  
  return null
}

/**
 * Search content by keyword
 */
export function searchContent(keyword: string): any[] {
  const results: any[] = []
  const lowerKeyword = keyword.toLowerCase()
  
  const searchObject = (obj: any, path: string = "") => {
    Object.entries(obj).forEach(([key, value]) => {
      const currentPath = path ? `${path}.${key}` : key
      
      if (typeof value === "string" && value.toLowerCase().includes(lowerKeyword)) {
        results.push({ path: currentPath, content: value })
      } else if (typeof value === "object" && value !== null) {
        searchObject(value, currentPath)
      }
    })
  }
  
  searchObject(contentData)
  return results
}

/**
 * Get all section badges
 */
export function getAllBadges() {
  return {
    home: {
      trustedBy: contentData.home.trustedBy.badge,
      caseStudies: contentData.home.caseStudies.badge,
      expertise: contentData.home.expertise.badge,
      testimonials: contentData.home.testimonials.badge,
      services: contentData.home.services.badge,
      faq: contentData.home.faq.badge,
    },
    wallOfLove: {
      hero: contentData.wallOfLove.hero.badge,
      userImpact: contentData.wallOfLove.userImpact.badge,
      testimonials: contentData.wallOfLove.customerTestimonials.badge,
      endorsements: contentData.wallOfLove.coworkerEndorsements.badge,
    },
    media: {
      hero: contentData.media.hero.badge,
      speaking: contentData.media.publicSpeaking.badge,
      podcasts: contentData.media.podcasts.badge,
      coverage: contentData.media.mediaCoverage.badge,
    },
    awards: {
      hero: contentData.awards.hero.badge,
      items: contentData.awards.items.badge,
    },
    metrics: {
      hero: contentData.metrics.hero.badge,
      potion: contentData.metrics.potion.badge,
      google: contentData.metrics.google.badge,
      knitHealth: contentData.metrics.knitHealth.badge,
      endurance: contentData.metrics.endurance.badge,
    },
  }
}

