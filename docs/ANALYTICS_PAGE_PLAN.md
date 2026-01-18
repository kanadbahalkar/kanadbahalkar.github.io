# Analytics Page Implementation Plan

## Overview
Create an admin-only Analytics page with password protection to track website performance and user engagement metrics using Google Analytics 4.

---

## Phase 1: Setup & Authentication

### 1.1 Install Dependencies
```bash
npm install react-ga4
npm install bcryptjs
npm install js-cookie
```

### 1.2 Environment Variables
Create/update `.env.local`:
```env
# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Admin Authentication
ADMIN_PASSWORD_HASH=<bcrypt_hash_of_your_password>
```

### 1.3 Password Protection Setup
**File:** `app/analytics/login/page.tsx`
- Simple login form with password input
- Client-side password verification using bcrypt
- Store authentication token in httpOnly cookie or localStorage
- Redirect to analytics page on successful login

**File:** `middleware.ts` (Optional - for server-side protection)
- Verify authentication token
- Redirect to login if not authenticated
- Only protect `/analytics` route

**File:** `lib/auth.ts`
- Password hashing utility
- Token generation/validation functions
- Hardcoded password: `process.env.ADMIN_PASSWORD_HASH`

---

## Phase 2: Google Analytics Integration

### 2.1 Setup Google Analytics Script
**File:** `app/layout.tsx`
```typescript
// Add Google Analytics script
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      </body>
    </html>
  )
}
```

### 2.2 Track Page Views
**File:** `lib/analytics.ts`
```typescript
import ReactGA from 'react-ga4'

export const initGA = () => {
  ReactGA.initialize(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)
}

export const logPageView = () => {
  ReactGA.send({ hitType: "pageview", page: window.location.pathname })
}

export const logEvent = (category, action, label) => {
  ReactGA.event({ category, action, label })
}
```

### 2.3 Track Contact Form Submissions
**File:** `app/contact/page.tsx`
Update the `handleSubmit` function:
```typescript
import { logEvent } from '@/lib/analytics'

const handleSubmit = (e) => {
  e.preventDefault()
  
  // Log form submission to GA
  logEvent('Contact', 'Form Submission', formData.service)
  
  // Your existing form submission logic
}
```

---

## Phase 3: Analytics Page Implementation

### 3.1 Main Analytics Dashboard
**File:** `app/analytics/page.tsx`

**Structure:**
```
- Authentication Check (client-side)
- Page Header with Logout Button
- Metrics Grid (5 sections):
  1. Performance Metrics
  2. Unique Visitors
  3. Website Sitemap
  4. Page Time Metrics
  5. Form Submissions
```

**Layout:**
- Use Bento Grid layout similar to Expertise Areas
- Real-time data refresh every 30 seconds
- Date range selector (Last 7 days, 30 days, 90 days)
- Export to CSV functionality

### 3.2 Section Details

#### Section 1: Performance Metrics
**Display:**
- Image lazy loading status (implemented/not implemented)
- Page load time (from GA)
- Core Web Vitals:
  - Largest Contentful Paint (LCP)
  - First Input Delay (FID)
  - Cumulative Layout Shift (CLS)
- Total images with lazy loading
- Media content status

**Implementation:**
- Static check for lazy loading implementation
- Fetch Core Web Vitals from Google Analytics API

#### Section 2: Monthly Unique Visitors
**Display:**
- Current month unique visitors
- Previous month comparison (% change)
- Line chart showing daily visitors
- Top traffic sources
- Device breakdown (Desktop/Mobile/Tablet)

**Implementation:**
- Fetch from GA4 Data API
- Use Chart.js or Recharts for visualization

#### Section 3: Website Structure (Sitemap)
**Display:**
- Visual sitemap tree
- Page count by section
- Links to all pages
- Last updated timestamp

**Structure:**
```
Home (/)
├── Wall of Love (/wall-of-love)
├── Media (/media)
├── Awards (/awards)
├── Metrics (/metrics)
├── Contact (/contact)
└── Analytics (/analytics) [Protected]
```

**Implementation:**
- Hardcoded sitemap structure
- Auto-generate from route structure (optional)

#### Section 4: Time Spent on Pages
**Display:**
- Table with columns:
  - Page Name
  - Average Time (mm:ss)
  - Bounce Rate (%)
  - Page Views
- Sort by time spent (descending)
- Color-coded engagement levels

**Implementation:**
- Fetch "average engagement time" from GA4
- Calculate per page using GA4 Data API

#### Section 5: Contact Form Submissions
**Display:**
- Total submissions this month
- Previous month comparison
- Recent submissions list (last 10):
  - Name
  - Email
  - Service
  - Date/Time
- Submissions by service type (pie chart)

**Implementation:**
- Store submissions in local JSON file or database
- Or fetch from GA4 events
- Real-time counter

---

## Phase 4: File Structure

```
app/
├── analytics/
│   ├── page.tsx                 # Main analytics dashboard
│   └── login/
│       └── page.tsx             # Login page
├── layout.tsx                   # Add GA script
└── contact/
    └── page.tsx                 # Update to track submissions

components/
├── analytics/
│   ├── PerformanceMetrics.tsx   # Section 1
│   ├── UniqueVisitors.tsx       # Section 2
│   ├── SitemapView.tsx          # Section 3
│   ├── PageTimeMetrics.tsx      # Section 4
│   └── FormSubmissions.tsx      # Section 5

lib/
├── analytics.ts                 # GA helper functions
├── auth.ts                      # Authentication utilities
└── googleAnalyticsAPI.ts        # GA4 Data API integration

middleware.ts                    # Route protection (optional)

.env.local                       # Environment variables
```

---

## Phase 5: Google Analytics 4 Data API Setup

### 5.1 Enable GA4 Data API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project or select existing
3. Enable "Google Analytics Data API"
4. Create Service Account
5. Download JSON key file
6. Add service account email to GA4 property with "Viewer" role

### 5.2 Install Google Analytics Data API
```bash
npm install @google-analytics/data
```

### 5.3 API Integration
**File:** `lib/googleAnalyticsAPI.ts`
```typescript
import { BetaAnalyticsDataClient } from '@google-analytics/data'

const analyticsDataClient = new BetaAnalyticsDataClient({
  credentials: JSON.parse(process.env.GA_SERVICE_ACCOUNT_KEY)
})

export async function getUniqueVisitors(startDate, endDate) {
  const [response] = await analyticsDataClient.runReport({
    property: `properties/${process.env.GA_PROPERTY_ID}`,
    dateRanges: [{ startDate, endDate }],
    dimensions: [{ name: 'date' }],
    metrics: [{ name: 'activeUsers' }]
  })
  return response
}

export async function getPageMetrics() {
  const [response] = await analyticsDataClient.runReport({
    property: `properties/${process.env.GA_PROPERTY_ID}`,
    dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
    dimensions: [{ name: 'pagePath' }],
    metrics: [
      { name: 'averageSessionDuration' },
      { name: 'bounceRate' },
      { name: 'screenPageViews' }
    ]
  })
  return response
}
```

### 5.4 Environment Variables Update
```env
GA_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
GA_PROPERTY_ID=123456789
```

---

## Phase 6: Implementation Steps

### Step 1: Authentication (Day 1)
- [ ] Create login page UI
- [ ] Implement password hashing
- [ ] Add authentication logic
- [ ] Test login/logout flow

### Step 2: GA4 Setup (Day 1-2)
- [ ] Create GA4 property
- [ ] Add tracking code to layout
- [ ] Set up GA4 Data API
- [ ] Test data collection

### Step 3: Analytics Page Structure (Day 2)
- [ ] Create main analytics page layout
- [ ] Add authentication guard
- [ ] Implement date range selector
- [ ] Create section placeholders

### Step 4: Implement Sections (Day 3-4)
- [ ] Section 1: Performance Metrics
- [ ] Section 2: Unique Visitors (with chart)
- [ ] Section 3: Website Sitemap
- [ ] Section 4: Page Time Metrics (with table)
- [ ] Section 5: Form Submissions

### Step 5: Data Integration (Day 4-5)
- [ ] Connect to GA4 Data API
- [ ] Implement data fetching for each metric
- [ ] Add loading states
- [ ] Handle errors gracefully

### Step 6: Polish & Testing (Day 5)
- [ ] Add refresh functionality
- [ ] Implement export to CSV
- [ ] Test all metrics
- [ ] Mobile responsiveness
- [ ] Security audit

---

## Phase 7: Security Considerations

### 7.1 Password Protection
- **Hardcoded Password:** Use bcrypt hash in environment variable
- **Session Management:** Use httpOnly cookies with expiration
- **Brute Force Protection:** Implement rate limiting (optional)

### 7.2 Data Protection
- **API Keys:** Never expose GA credentials client-side
- **Server-Side API:** Use Next.js API routes for GA Data API calls
- **Authentication:** Verify on every request

### 7.3 Access Control
- **Route Protection:** Middleware or client-side guards
- **Logout Mechanism:** Clear session and redirect
- **Session Timeout:** Auto-logout after 1 hour of inactivity

---

## Phase 8: Optional Enhancements

### 8.1 Advanced Features
- Real-time visitor tracking
- Geographic distribution map
- Conversion funnel analysis
- A/B testing results
- SEO metrics integration

### 8.2 Notifications
- Email alerts for milestone achievements
- Weekly/Monthly summary reports
- Form submission notifications

### 8.3 Data Export
- CSV export for all metrics
- PDF report generation
- Scheduled email reports

---

## Sample Environment Variables

```env
# .env.local

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
GA_PROPERTY_ID=123456789
GA_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"..."}

# Admin Authentication
ADMIN_PASSWORD_HASH=$2a$10$abcdefghijklmnopqrstuvwxyz123456789
# Generated from: bcrypt.hash("your_secure_password", 10)

# Session Secret
SESSION_SECRET=your-random-secret-key-min-32-chars
```

---

## Sample Password Generation Script

**File:** `scripts/generate-password-hash.js`
```javascript
const bcrypt = require('bcryptjs')

const password = 'YourSecurePassword123!'
const hash = bcrypt.hashSync(password, 10)

console.log('Password Hash:', hash)
console.log('Add this to your .env.local:')
console.log(`ADMIN_PASSWORD_HASH=${hash}`)
```

Run with:
```bash
node scripts/generate-password-hash.js
```

---

## Testing Checklist

- [ ] Login with correct password succeeds
- [ ] Login with incorrect password fails
- [ ] Protected route redirects to login
- [ ] Logout clears session
- [ ] GA tracking fires on page view
- [ ] Form submissions tracked in GA
- [ ] All metrics display correctly
- [ ] Date range filter works
- [ ] Charts render properly
- [ ] Mobile responsive layout
- [ ] No console errors
- [ ] API keys not exposed client-side

---

## Documentation

### For You (Admin)
1. **Login URL:** `https://yourdomain.com/analytics/login`
2. **Default Password:** [Store securely in password manager]
3. **GA4 Dashboard:** [Link to GA4 property]
4. **Service Account Email:** [Store securely]

### Maintenance
- GA4 Data API quotas: 50,000 tokens per day
- Session timeout: 1 hour
- Data refresh interval: 30 seconds
- Cache duration: 5 minutes (for API calls)

---

## Estimated Timeline

- **Phase 1-2 (Setup & Auth):** 1 day
- **Phase 3 (Page Structure):** 0.5 days
- **Phase 4 (Section Implementation):** 2 days
- **Phase 5 (API Integration):** 1.5 days
- **Phase 6 (Testing & Polish):** 1 day

**Total:** ~6 days

---

## Next Steps

1. Review this plan and approve
2. Create Google Analytics 4 property
3. Set up Service Account for GA4 Data API
4. Generate password hash
5. Begin implementation following phases

---

## Notes

- All placeholder content will be marked with `[Placeholder]`
- Real-time metrics update every 30 seconds
- Historical data available after 24-48 hours of GA tracking
- Consider using a database for form submissions in production
- Implement proper logging for debugging

---

**Status:** Ready for Implementation
**Last Updated:** [Current Date]

