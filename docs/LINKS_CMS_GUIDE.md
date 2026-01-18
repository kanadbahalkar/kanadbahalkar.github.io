# Links CMS - Content Management Guide

## Overview

The `content/links.json` file serves as a centralized Content Management System (CMS) for all links across your personal brand website. Instead of editing code directly, you can update this single JSON file to manage all URLs, navigation items, social media links, and CTAs throughout the site.

## File Location

```
content/links.json
```

## Quick Start

### Updating Links

1. Open `content/links.json` in your editor
2. Find the section you want to update
3. Modify the URLs, labels, or settings
4. Save the file
5. Changes will be reflected across the site automatically

**No code changes required!**

## File Structure

### 1. Metadata

```json
"metadata": {
  "version": "1.0.0",
  "lastUpdated": "2025-11-04",
  "description": "Centralized link management..."
}
```

- `version`: Track changes to your link configuration
- `lastUpdated`: When the file was last modified
- `description`: Notes about the purpose of this file

### 2. Site Configuration

```json
"site": {
  "url": "https://kanadbahalkar.com",
  "name": "Kanad Bahalkar"
}
```

**What to update:**
- `url`: Your production domain
- `name`: Your site name

### 3. Navigation

#### Primary Navigation Links

```json
"navigation": {
  "primary": [
    {
      "id": "metrics",
      "label": "Metrics",
      "href": "/metrics",
      "external": false,
      "enabled": true
    },
    ...
  ]
}
```

**Properties:**
- `id`: Unique identifier (for tracking)
- `label`: Text shown in navigation
- `href`: URL or path
- `external`: `true` for external links, `false` for internal
- `enabled`: `true` to show, `false` to hide

**To add a new nav item:**
```json
{
  "id": "new-page",
  "label": "New Page",
  "href": "/new-page",
  "external": false,
  "enabled": true
}
```

**To hide a nav item temporarily:**
Change `"enabled": true` to `"enabled": false`

#### CTA Button

```json
"cta": {
  "label": "Get in Touch",
  "href": "/contact",
  "external": false
}
```

### 4. Social Media Links

```json
"social": {
  "linkedin": {
    "label": "LinkedIn",
    "username": "[your-linkedin]",
    "url": "https://linkedin.com/in/[your-linkedin]",
    "enabled": true
  },
  ...
}
```

**To update your social profiles:**

1. **LinkedIn:**
   ```json
   "linkedin": {
     "label": "LinkedIn",
     "username": "kanadbahalkar",
     "url": "https://linkedin.com/in/kanadbahalkar",
     "enabled": true
   }
   ```

2. **GitHub:**
   ```json
   "github": {
     "label": "GitHub",
     "username": "kanadbahalkar",
     "url": "https://github.com/kanadbahalkar",
     "enabled": true
   }
   ```

3. **Twitter/X:**
   ```json
   "twitter": {
     "label": "Twitter/X",
     "username": "@kanadbahalkar",
     "url": "https://twitter.com/kanadbahalkar",
     "enabled": true
   }
   ```

4. **Email:**
   ```json
   "email": {
     "label": "Email",
     "address": "kanad@kanadbahalkar.com",
     "url": "mailto:kanad@kanadbahalkar.com",
     "enabled": true
   }
   ```

**To add a new social platform:**
```json
"medium": {
  "label": "Medium",
  "username": "@kanadbahalkar",
  "url": "https://medium.com/@kanadbahalkar",
  "enabled": true
}
```

### 5. Contact Information

```json
"contact": {
  "email": "kanad@example.com",
  "linkedin": "https://linkedin.com/in/[your-linkedin]",
  "twitter": "https://twitter.com/[your-twitter]",
  "calendly": "https://calendly.com/[your-calendly]",
  "phone": "+1 (XXX) XXX-XXXX"
}
```

**Update all your contact details here:**
- Used in contact page sidebar
- Footer contact section
- CTA sections

### 6. Footer Links

```json
"footer": {
  "columns": [
    {
      "title": "Services",
      "links": [
        {
          "label": "Advisory",
          "href": "/#services",
          "external": false
        },
        ...
      ]
    },
    ...
  ]
}
```

**To add a new footer column:**
```json
{
  "title": "Resources",
  "links": [
    {
      "label": "Blog",
      "href": "/blog",
      "external": false
    },
    {
      "label": "Case Studies",
      "href": "/case-studies",
      "external": false
    }
  ]
}
```

**To update copyright:**
```json
"copyright": "© 2025 Kanad Bahalkar. All rights reserved."
```

### 7. Page-Specific Links

Each page has its own configuration:

```json
"pages": {
  "home": {
    "path": "/",
    "cta": {
      "primary": {
        "label": "Get in Touch",
        "href": "/contact",
        "external": false
      }
    }
  },
  "wallOfLove": {
    "path": "/wall-of-love",
    "backLink": {
      "label": "← Back to Home",
      "href": "/",
      "external": false
    }
  }
}
```

### 8. External Resources

```json
"externalResources": {
  "portfolio": {
    "potion": {
      "name": "Potion",
      "description": "AI Video Prospecting Platform",
      "url": "https://potion.com",
      "enabled": false
    }
  }
}
```

**To link to your projects:**
```json
"potion": {
  "name": "Potion",
  "description": "AI Video Prospecting Platform",
  "url": "https://trypotion.com",
  "enabled": true
}
```

### 9. Call-to-Actions (CTAs)

```json
"callToActions": {
  "default": {
    "label": "Get in Touch",
    "href": "/contact",
    "external": false
  },
  "consultation": {
    "label": "Book a Consultation",
    "href": "/contact",
    "external": false
  }
}
```

**To change CTA text site-wide:**
Update the `"default"` CTA label.

**To link to external booking:**
```json
"consultation": {
  "label": "Book a Call",
  "href": "https://calendly.com/kanadbahalkar",
  "external": true
}
```

## Common Update Scenarios

### Scenario 1: Update Your Social Media URLs

**What to do:**
1. Open `content/links.json`
2. Find the `"social"` section
3. Update each platform's `url` and `username`
4. Save the file

**Example:**
```json
"social": {
  "linkedin": {
    "label": "LinkedIn",
    "username": "kanadbahalkar",
    "url": "https://linkedin.com/in/kanadbahalkar",
    "enabled": true
  },
  "twitter": {
    "label": "Twitter/X",
    "username": "@kanad_ai",
    "url": "https://twitter.com/kanad_ai",
    "enabled": true
  }
}
```

### Scenario 2: Add a New Navigation Item

**What to do:**
1. Open `content/links.json`
2. Find `"navigation" → "primary"`
3. Add a new object to the array
4. Save the file

**Example - Adding "About" page:**
```json
"primary": [
  {
    "id": "about",
    "label": "About",
    "href": "/about",
    "external": false,
    "enabled": true
  },
  {
    "id": "metrics",
    "label": "Metrics",
    "href": "/metrics",
    "external": false,
    "enabled": true
  },
  ...
]
```

### Scenario 3: Update Your Email Address

**What to do:**
1. Open `content/links.json`
2. Search for your old email (e.g., "kanad@example.com")
3. Replace all occurrences with your new email
4. Save the file

**Locations to update:**
- `"social" → "email" → "address"`
- `"social" → "email" → "url"`
- `"contact" → "email"`

### Scenario 4: Hide a Navigation Item Temporarily

**What to do:**
1. Open `content/links.json`
2. Find the nav item in `"navigation" → "primary"`
3. Change `"enabled": true` to `"enabled": false`
4. Save the file

**Example:**
```json
{
  "id": "blog",
  "label": "Blog",
  "href": "/blog",
  "external": false,
  "enabled": false  // This will hide the Blog link
}
```

### Scenario 5: Link to External Booking System

**What to do:**
1. Open `content/links.json`
2. Find `"contact" → "calendly"`
3. Update with your Calendly URL
4. Update CTAs to use Calendly
5. Save the file

**Example:**
```json
"contact": {
  "calendly": "https://calendly.com/kanadbahalkar/30min"
},
"callToActions": {
  "consultation": {
    "label": "Book a 30-min Call",
    "href": "https://calendly.com/kanadbahalkar/30min",
    "external": true
  }
}
```

## Using the Links in Code

### Helper Functions

The `lib/links.ts` file provides helper functions to access links:

```typescript
import {
  getNavigationLinks,
  getSocialLinks,
  getContactInfo,
  getFooterConfig,
  getDefaultCTA
} from "@/lib/links"

// Get navigation links
const navLinks = getNavigationLinks()

// Get social media links
const social = getSocialLinks()

// Get contact info
const contact = getContactInfo()

// Get default CTA
const cta = getDefaultCTA()
```

### Example Usage in Components

```typescript
import { getNavigationLinks, getNavigationCTA } from "@/lib/links"

export default function Navigation() {
  const links = getNavigationLinks()
  const cta = getNavigationCTA()
  
  return (
    <nav>
      {links.map((link) => (
        <a key={link.id} href={link.href}>
          {link.label}
        </a>
      ))}
      <a href={cta.href}>{cta.label}</a>
    </nav>
  )
}
```

## Best Practices

### 1. Always Use Consistent Formatting
- Keep the JSON properly formatted (use a JSON validator)
- Maintain consistent indentation
- Use double quotes for strings

### 2. Test After Making Changes
- Save the file
- Refresh your browser
- Check that links work correctly

### 3. Use External Flag Correctly
- `"external": true` for links to other websites
- `"external": false` for internal pages
- External links automatically open in new tabs

### 4. Keep Backups
- Before major changes, copy the file
- Save as `links.json.backup`
- Restore if needed

### 5. Update Version and Date
When making significant changes:
```json
"metadata": {
  "version": "1.1.0",
  "lastUpdated": "2025-11-15",
  "description": "Updated social media URLs"
}
```

## Troubleshooting

### Issue: Changes not appearing

**Solution:**
1. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache
3. Restart the development server

### Issue: JSON syntax error

**Solution:**
1. Use a JSON validator (jsonlint.com)
2. Check for:
   - Missing commas
   - Extra commas at the end
   - Unclosed brackets or quotes
3. Use VS Code with JSON validation enabled

### Issue: Link not working

**Solution:**
1. Check the `href` value is correct
2. Verify `external` flag matches the URL type
3. Ensure `enabled` is set to `true`

## Advanced Features

### Adding Custom Fields

You can extend the JSON with custom fields:

```json
"social": {
  "linkedin": {
    "label": "LinkedIn",
    "url": "https://linkedin.com/in/kanadbahalkar",
    "enabled": true,
    "customField": "your-value",
    "analytics": {
      "trackingId": "linkedin-profile"
    }
  }
}
```

### Link Tracking

Add tracking parameters to URLs:

```json
{
  "label": "View Project",
  "href": "https://potion.com?utm_source=personal-site&utm_medium=portfolio",
  "external": true
}
```

## Migration Checklist

When you're ready to update your links:

- [ ] Update all social media URLs in `"social"` section
- [ ] Update email addresses in `"contact"` and `"social.email"`
- [ ] Update Calendly/booking link in `"contact.calendly"`
- [ ] Review navigation links in `"navigation.primary"`
- [ ] Update footer links if needed
- [ ] Update site URL in `"site.url"`
- [ ] Update copyright year and name
- [ ] Enable/disable social platforms as needed
- [ ] Test all links work correctly
- [ ] Update `metadata.lastUpdated` and `version`

## Need Help?

- **JSON Syntax Help**: [JSON.org](https://www.json.org/)
- **Validation Tool**: [JSONLint](https://jsonlint.com/)
- **File Location**: `/content/links.json`
- **Helper Library**: `/lib/links.ts`

---

**Remember**: After updating `links.json`, all changes will automatically reflect across your entire website. No code changes needed! 🎉

