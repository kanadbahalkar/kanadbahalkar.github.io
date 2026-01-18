# Analytics Dashboard Setup Guide

## Overview

The Analytics Dashboard provides insights into website performance, visitor engagement, and lead generation. It includes 5 key sections:

1. **Performance Metrics** - Core Web Vitals and lazy loading status
2. **Monthly Unique Visitors** - Traffic trends and source breakdown
3. **Website Sitemap** - Complete site structure overview
4. **Page Time Metrics** - Engagement time per page
5. **Form Submissions** - Contact form lead tracking

## Access

The analytics dashboard is admin-only and requires password authentication:

- **URL**: `/analytics`
- **Login URL**: `/analytics/login`
- **Default Password**: `admin123` (⚠️ Change this in production!)

## Setup Instructions

### Step 1: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp env.example .env.local
   ```

2. Update the following variables in `.env.local`:
   ```env
   # Get your GA4 Measurement ID from Google Analytics
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   
   # Change the default admin password
   NEXT_PUBLIC_ADMIN_PASSWORD=your_secure_password_here
   ```

### Step 2: Set Up Google Analytics 4

1. **Create a GA4 Property** (if you don't have one):
   - Go to [Google Analytics](https://analytics.google.com/)
   - Create a new property for `kanadbahalkar.com`
   - Select "Web" as the platform

2. **Get Your Measurement ID**:
   - Navigate to Admin → Data Streams
   - Click on your web data stream
   - Copy the Measurement ID (format: G-XXXXXXXXXX)
   - Paste it in `.env.local` as `NEXT_PUBLIC_GA_MEASUREMENT_ID`

3. **Verify Installation**:
   - Run the development server: `pnpm dev`
   - Visit any page on the site
   - Go to GA4 → Reports → Realtime
   - You should see your visit appear within 30 seconds

### Step 3: Update Admin Password

⚠️ **Important**: Change the default password before deploying to production!

1. Open `lib/auth.ts`
2. Locate the line:
   ```typescript
   const ADMIN_PASSWORD = "admin123"; // TODO: Change this to a secure password
   ```
3. Replace `admin123` with a strong password
4. Alternatively, use environment variable:
   ```typescript
   const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";
   ```

### Step 4: Test the Dashboard

1. Start the development server:
   ```bash
   pnpm dev
   ```

2. Navigate to `/analytics/login`

3. Enter the admin password

4. Explore the dashboard sections

## Current Implementation Status

### ✅ Completed

- Password-protected admin area
- Session management (1-hour timeout)
- 5 dashboard sections with placeholder data
- Google Analytics integration (tracking code)
- Contact form event tracking
- Responsive design

### 🔄 Using Placeholder Data

The following sections currently display **static placeholder data**:

- Performance Metrics (Core Web Vitals)
- Unique Visitors (monthly trends)
- Page Time Metrics (engagement)
- Form Submissions (lead tracking)

### 🚀 Future Enhancements

To display real data from Google Analytics, you'll need to:

1. **Enable Google Analytics Data API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable "Google Analytics Data API (GA4)"
   - Create service account credentials

2. **Create API Route**:
   - Create `/app/api/analytics/route.ts`
   - Implement server-side data fetching using `@google-analytics/data`
   - Return formatted data for each section

3. **Update Components**:
   - Replace placeholder data with API calls
   - Add loading states
   - Implement error handling

## Features

### Authentication

- **Password Protection**: Simple password-based authentication
- **Session Management**: 1-hour session with automatic logout
- **Session Timer**: Visual countdown in the dashboard

### Dashboard Sections

#### 1. Performance Metrics
- Lazy loading status for images
- Core Web Vitals (LCP, FID, CLS)
- Page load time metrics

#### 2. Unique Visitors
- Monthly visitor count with growth percentage
- Last 7 days bar chart
- Traffic source breakdown (Direct, Organic, Social, Referral)
- Device breakdown (Desktop, Mobile, Tablet)

#### 3. Website Sitemap
- Complete list of all pages
- Sections within each page
- Page status indicators
- XML sitemap generation button

#### 4. Page Time Metrics
- Average time spent on each page
- Engagement level indicators (High/Medium/Low)
- Bounce rate per page
- Page views and unique visitors

#### 5. Form Submissions
- Total and monthly submission counts
- Growth rate tracking
- Service interest breakdown
- Recent submissions table with status
- Monthly trend chart

### Security Considerations

⚠️ **Current Limitations**:

1. **Client-Side Password Check**: Password verification happens in the browser. This is **not secure for production**.

2. **Recommended for Production**:
   - Implement server-side authentication (NextAuth.js)
   - Use environment variables for sensitive data
   - Add rate limiting for login attempts
   - Implement HTTPS only
   - Use secure session tokens (JWT)

## File Structure

```
app/
├── analytics/
│   ├── page.tsx              # Main dashboard
│   └── login/
│       └── page.tsx          # Login page
components/
└── analytics/
    ├── PerformanceMetrics.tsx
    ├── UniqueVisitors.tsx
    ├── SitemapView.tsx
    ├── PageTimeMetrics.tsx
    └── FormSubmissions.tsx
lib/
├── auth.ts                    # Authentication utilities
└── analytics.ts               # GA tracking helpers
```

## Troubleshooting

### Google Analytics not tracking

1. Verify `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set correctly
2. Check browser console for GA errors
3. Ensure ad blockers are disabled for testing
4. Use GA4 DebugView to see real-time events

### Dashboard shows "Loading..." forever

1. Check browser console for JavaScript errors
2. Verify localStorage is enabled in your browser
3. Clear browser cache and cookies

### Can't login to dashboard

1. Verify the password in `lib/auth.ts`
2. Check browser console for errors
3. Clear localStorage: `localStorage.clear()`

## Support

For issues or questions about the analytics implementation:

1. Check the [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)
2. Review the [Next.js Analytics Guide](https://nextjs.org/docs/app/building-your-application/optimizing/analytics)
3. Refer to the implementation plan: `ANALYTICS_PAGE_PLAN.md`

## Next Steps

1. ✅ Set up Google Analytics 4 property
2. ✅ Configure environment variables
3. ✅ Change default admin password
4. ⏳ Deploy to production
5. ⏳ Implement Google Analytics Data API for real data
6. ⏳ Set up email notifications for form submissions
7. ⏳ Add advanced security (NextAuth.js)

---

**Last Updated**: November 4, 2025  
**Version**: 1.0.0

