/**
 * Analytics tracking utilities
 * Integrates with Google Analytics 4
 */

// Initialize GA (call this once in app startup)
export function initGA(measurementId: string): void {
  if (typeof window === "undefined") return;
  
  // GA will be loaded via script tag in layout
  if ((window as any).gtag) {
    (window as any).gtag("config", measurementId);
  }
}

// Track page views
export function logPageView(url: string): void {
  if (typeof window === "undefined") return;
  
  if ((window as any).gtag) {
    (window as any).gtag("event", "page_view", {
      page_path: url,
    });
  }
}

// Track custom events
export function logEvent(
  category: string,
  action: string,
  label?: string,
  value?: number
): void {
  if (typeof window === "undefined") return;
  
  if ((window as any).gtag) {
    (window as any).gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

// Track form submissions
export function logFormSubmission(
  formName: string,
  service?: string
): void {
  logEvent("Contact", "Form Submission", service || formName);
}

// Track button clicks
export function logButtonClick(buttonName: string, location?: string): void {
  logEvent("Engagement", "Button Click", `${buttonName}${location ? ` - ${location}` : ""}`);
}

// Track navigation clicks
export function logNavigation(destination: string): void {
  logEvent("Navigation", "Link Click", destination);
}

