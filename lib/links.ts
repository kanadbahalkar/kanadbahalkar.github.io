/**
 * Link management utilities
 * Provides type-safe access to the centralized links.json CMS
 */

import linksData from "@/content/links.json"

export type LinkConfig = {
  id?: string
  label: string
  href: string
  external: boolean
  enabled?: boolean
}

export type SocialLink = {
  label: string
  username?: string
  address?: string
  url: string
  enabled: boolean
}

export type CTALink = {
  label: string
  href: string
  external: boolean
}

/**
 * Get all primary navigation links
 */
export function getNavigationLinks(): LinkConfig[] {
  return linksData.navigation.primary.filter((link) => link.enabled !== false)
}

/**
 * Get the navigation CTA button
 */
export function getNavigationCTA(): CTALink {
  return linksData.navigation.cta
}

/**
 * Get logo configuration
 */
export function getLogoConfig() {
  return linksData.navigation.logo
}

/**
 * Get all social media links
 */
export function getSocialLinks() {
  return linksData.social
}

/**
 * Get enabled social media links only
 */
export function getEnabledSocialLinks() {
  const social = linksData.social
  const enabled: Record<string, SocialLink> = {}
  
  Object.entries(social).forEach(([key, value]) => {
    if (value.enabled) {
      enabled[key] = value
    }
  })
  
  return enabled
}

/**
 * Get contact information
 */
export function getContactInfo() {
  return linksData.contact
}

/**
 * Get footer configuration
 */
export function getFooterConfig() {
  return linksData.footer
}

/**
 * Get links for a specific page
 */
export function getPageLinks(pageName: keyof typeof linksData.pages) {
  return linksData.pages[pageName]
}

/**
 * Get all CTA configurations
 */
export function getCTALinks() {
  return linksData.callToActions
}

/**
 * Get default CTA
 */
export function getDefaultCTA(): CTALink {
  return linksData.callToActions.default
}

/**
 * Get external resources
 */
export function getExternalResources() {
  return linksData.externalResources
}

/**
 * Get portfolio projects
 */
export function getPortfolioProjects() {
  return linksData.externalResources.portfolio
}

/**
 * Get trusted companies
 */
export function getTrustedCompanies() {
  return linksData.externalResources.trustedBy.companies.filter(
    (company) => company.enabled !== false
  )
}

/**
 * Get site metadata
 */
export function getSiteMetadata() {
  return {
    ...linksData.metadata,
    ...linksData.site,
  }
}

/**
 * Get utility links (sitemap, rss, robots)
 */
export function getUtilityLinks() {
  return linksData.utilities
}

/**
 * Helper to check if a link is external
 */
export function isExternalLink(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")
}

/**
 * Get link attributes for external links
 */
export function getExternalLinkProps(external: boolean) {
  if (external) {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
    }
  }
  return {}
}

