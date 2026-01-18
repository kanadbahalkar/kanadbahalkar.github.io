# Quick Guide: How to Update Text Content on Your Website

## The Simple Way (Recommended)

All your website text content is stored in **one file**:

```
content/text-content.json
```

## What Can You Update?

✅ Headlines and taglines  
✅ Descriptions and body text  
✅ Button labels  
✅ Service descriptions  
✅ Testimonials and quotes  
✅ FAQ questions and answers  
✅ Case study descriptions  
✅ Section badges  
✅ Form labels and placeholders  
✅ Success/error messages  

**Everything is in one place!**

## Quick Update Guide

### 1. Update Your Hero Headline

Open `content/text-content.json` and find:

```json
"home": {
  "hero": {
    "headline": "Empowering seed-stage founders...",  // ← Change this
    "description": "CEO at Potion, building..."       // ← And this
  }
}
```

### 2. Update Your Bio/Tagline

```json
"site": {
  "name": "Kanad Bahalkar",
  "tagline": "Fractional CPO | AI & Product Leadership",  // ← Change this
  "description": "Empowering seed-stage founders...",     // ← And this
  "fullBio": "CEO at Potion, building AI-powered..."      // ← And this
}
```

### 3. Update Service Descriptions

```json
"home": {
  "services": {
    "offerings": [
      {
        "name": "Advisory",
        "tagline": "Strategic guidance for...",  // ← Change this
        "description": "Strategic guidance...",  // ← Change this
        "features": [
          "4-6 hours per month",  // ← Update these
          "Strategic product roadmap",
          ...
        ]
      }
    ]
  }
}
```

### 4. Update Testimonials

```json
"home": {
  "testimonials": {
    "items": [
      {
        "quote": "Kanad's expertise in AI...",  // ← Change quote
        "name": "[Startup Founder Name]",       // ← Change name
        "title": "CEO",                         // ← Change title
        "company": "[AI Startup Name]"          // ← Change company
      }
    ]
  }
}
```

### 5. Update FAQ Content

```json
"home": {
  "faq": {
    "questions": [
      {
        "question": "What is a Fractional CPO?",     // ← Change question
        "answer": "A Fractional CPO provides..."      // ← Change answer
      }
    ]
  }
}
```

## Common Update Scenarios

### Scenario 1: Change Homepage Headline

**File**: `content/text-content.json`  
**Location**: `"home" → "hero" → "headline"`  
**Change**: Update the text

**Example:**
```json
"headline": "Your new compelling headline here"
```

### Scenario 2: Update Your Professional Title

**File**: `content/text-content.json`  
**Location**: `"site" → "tagline"`  
**Change**: Update the tagline

**Example:**
```json
"tagline": "Fractional CPO | Product & AI Strategy"
```

### Scenario 3: Add/Edit a Service

**File**: `content/text-content.json`  
**Location**: `"home" → "services" → "offerings"`  
**Action**: Edit existing or add new service

**Example:**
```json
{
  "name": "Your New Service",
  "tagline": "Brief tagline",
  "description": "Detailed description...",
  "pricing": "Pricing model",
  "features": [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ],
  "ideal": "Who this is for"
}
```

### Scenario 4: Update Case Study

**File**: `content/text-content.json`  
**Location**: `"home" → "caseStudies" → "projects"`  
**Action**: Edit project details

**Example:**
```json
{
  "title": "Your Project Title",
  "description": "What you built and achieved...",
  "company": "Company Name",
  "metrics": ["Metric 1", "Metric 2"]
}
```

### Scenario 5: Change Button Text

**File**: `content/text-content.json`  
**Location**: `"common" → "buttons"`  
**Change**: Update button labels

**Example:**
```json
"buttons": {
  "learnMore": "Discover More",
  "getStarted": "Start Now",
  "contactMe": "Let's Talk"
}
```

### Scenario 6: Update Contact Form Labels

**File**: `content/text-content.json`  
**Location**: `"contact" → "form" → "labels"`  
**Change**: Update form field labels

**Example:**
```json
"labels": {
  "name": "Full Name",
  "email": "Email Address",
  "message": "Your Message"
}
```

## File Structure Overview

### Homepage Content
```json
"home": {
  "hero": {...},              // Hero section
  "trustedBy": {...},         // Client logos section
  "caseStudies": {...},       // Project showcases
  "expertise": {...},         // Expertise areas
  "testimonials": {...},      // Customer quotes
  "services": {...},          // Service offerings
  "faq": {...},               // FAQ section
  "cta": {...}                // Call-to-action
}
```

### Other Pages
```json
"wallOfLove": {...},   // Wall of Love page
"media": {...},        // Media page
"awards": {...},       // Awards page
"metrics": {...},      // Metrics page
"contact": {...},      // Contact page
"analytics": {...}     // Analytics page
```

### Common Content
```json
"common": {
  "buttons": {...},      // All button labels
  "labels": {...},       // Badges and labels
  "placeholders": {...}, // Form placeholders
  "messages": {...}      // System messages
}
```

## Best Practices

### 1. Keep Backups
Before major changes:
```bash
cp content/text-content.json content/text-content.json.backup
```

### 2. Test After Updating
1. Save the file
2. Refresh your browser
3. Check the changes appear correctly
4. Read through for typos

### 3. Use Consistent Tone
- Keep your brand voice consistent
- Match the tone across all sections
- Professional yet approachable

### 4. Optimize for SEO
- Include relevant keywords naturally
- Keep headlines clear and compelling
- Use descriptive text

### 5. Keep It Concise
- Headlines: 10-15 words
- Descriptions: 2-3 sentences
- Testimonials: 2-3 sentences

## Important Notes

⚠️ **JSON Syntax Rules:**
- Use double quotes `"` not single quotes `'`
- Don't add commas after the last item
- Close all brackets `{` with `}`
- Escape special characters if needed

💡 **Line Breaks:**
Use `\n` for line breaks in text:
```json
"description": "First line.\nSecond line."
```

🔧 **Special Characters:**
Escape quotes inside text:
```json
"quote": "He said, \"This is amazing!\""
```

## Validation & Testing

### Check JSON Syntax
Use [JSONLint.com](https://jsonlint.com/) to validate your JSON before saving.

### Test Checklist
- [ ] Save the file
- [ ] Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- [ ] Check homepage
- [ ] Check all other pages
- [ ] Test on mobile view
- [ ] Read for typos and grammar

## Troubleshooting

### Changes not appearing?
1. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Restart the dev server: `pnpm dev`

### JSON syntax error?
1. Use [JSONLint.com](https://jsonlint.com/)
2. Check for:
   - Missing or extra commas
   - Unclosed brackets or quotes
   - Special characters that need escaping

### Text looks weird?
1. Check for unescaped special characters
2. Verify line breaks are using `\n`
3. Ensure no extra spaces

## Quick Reference: Common Sections

### Hero Section
Path: `home.hero`
```json
{
  "headline": "Main headline",
  "description": "Brief description",
  "cta": {
    "primary": "Primary button",
    "secondary": "Secondary button"
  }
}
```

### Services
Path: `home.services.offerings[index]`
```json
{
  "name": "Service Name",
  "tagline": "One-line pitch",
  "description": "Detailed description",
  "pricing": "Pricing model",
  "features": ["Feature 1", "Feature 2"]
}
```

### Testimonials
Path: `home.testimonials.items[index]`
```json
{
  "quote": "Customer quote",
  "name": "Person Name",
  "title": "Job Title",
  "company": "Company Name"
}
```

### FAQ
Path: `home.faq.questions[index]`
```json
{
  "question": "Question text?",
  "answer": "Detailed answer..."
}
```

## Need Help?

📖 **Detailed Guide**: See `CONTENT_CMS_GUIDE.md` for comprehensive documentation  
🔍 **Check Syntax**: Use [JSONLint.com](https://jsonlint.com/) to validate JSON  
📁 **File Location**: `/content/text-content.json`  
🛠️ **Helper Functions**: `/lib/content.ts`

---

**Remember**: After updating `content/text-content.json`, refresh your browser to see changes. No code editing needed! 🎉

## What's Next?

1. Open `content/text-content.json`
2. Update your bio and tagline in `"site"` section
3. Update hero section in `"home" → "hero"`
4. Replace placeholder names in testimonials
5. Customize service descriptions
6. Update FAQ to match your offerings
7. Save and test!

