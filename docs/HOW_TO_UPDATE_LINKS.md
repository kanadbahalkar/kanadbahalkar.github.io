# Quick Guide: How to Update Links on Your Website

## The Simple Way (Recommended)

All your website links are stored in **one file**:

```
content/links.json
```

### Step-by-Step Guide

#### 1. Update Your Social Media URLs

Open `content/links.json` and find the `"social"` section:

```json
"social": {
  "linkedin": {
    "label": "LinkedIn",
    "username": "kanadbahalkar",          // ← Change this
    "url": "https://linkedin.com/in/kanadbahalkar",  // ← Change this
    "enabled": true
  },
  "github": {
    "label": "GitHub",
    "username": "kanadbahalkar",          // ← Change this
    "url": "https://github.com/kanadbahalkar",  // ← Change this
    "enabled": true
  },
  "twitter": {
    "label": "Twitter/X",
    "username": "@kanadbahalkar",         // ← Change this
    "url": "https://twitter.com/kanadbahalkar",  // ← Change this
    "enabled": true
  },
  "email": {
    "label": "Email",
    "address": "kanad@kanadbahalkar.com",  // ← Change this
    "url": "mailto:kanad@kanadbahalkar.com",  // ← Change this
    "enabled": true
  }
}
```

**Replace placeholders with your actual URLs!**

#### 2. Update Your Email Address

Search for `"kanad@example.com"` in the file and replace **all occurrences** with your real email:

```json
"email": {
  "address": "your.real.email@domain.com",
  "url": "mailto:your.real.email@domain.com"
}
```

Also update in:
- `"contact" → "email"`
- `"social" → "email"`
- `"footer" → "social" → "email"`

#### 3. Add Your Calendly Link (Optional)

If you use Calendly for bookings:

```json
"contact": {
  "calendly": "https://calendly.com/yourname/30min"
}
```

Then update the CTA to use it:

```json
"callToActions": {
  "consultation": {
    "label": "Book a 30-min Call",
    "href": "https://calendly.com/yourname/30min",
    "external": true
  }
}
```

## What Gets Updated Automatically

When you edit `content/links.json`, these parts of your website update:

✅ **Top Navigation** - All menu links  
✅ **Footer** - Social icons and links  
✅ **Contact Page** - All contact methods  
✅ **CTAs** - "Get in Touch" buttons  
✅ **Social Icons** - Everywhere they appear

## Common Tasks

### Hide a Navigation Item

Find the item and set `"enabled": false`:

```json
{
  "id": "blog",
  "label": "Blog",
  "href": "/blog",
  "external": false,
  "enabled": false  // ← This hides it
}
```

### Add a New Navigation Item

Add to the `"primary"` array:

```json
{
  "id": "about",
  "label": "About",
  "href": "/about",
  "external": false,
  "enabled": true
}
```

### Link to External Resource

```json
{
  "label": "My Portfolio",
  "href": "https://your-portfolio-site.com",
  "external": true  // ← Makes it open in new tab
}
```

### Update Footer Links

Find `"footer" → "columns"` and edit:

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
        }
      ]
    }
  ]
}
```

## Important Notes

⚠️ **JSON Syntax Rules:**
- Use double quotes `"` not single quotes `'`
- Don't add commas after the last item in a list
- Every `{` needs a closing `}`
- Every `[` needs a closing `]`

💡 **Testing Your Changes:**
1. Save the file
2. Refresh your browser
3. Click the links to make sure they work

🔧 **If Something Breaks:**
- Use [JSONLint.com](https://jsonlint.com/) to check for errors
- Make sure all URLs are complete (with `https://`)
- Check that quotes and commas are correct

## Example: Complete Social Media Update

**Before:**
```json
"linkedin": {
  "url": "https://linkedin.com/in/[your-linkedin]",
  "enabled": true
}
```

**After:**
```json
"linkedin": {
  "url": "https://linkedin.com/in/kanadbahalkar",
  "enabled": true
}
```

## Need Help?

📖 **Detailed Guide**: See `LINKS_CMS_GUIDE.md` for comprehensive documentation  
🔍 **Check Syntax**: Use [JSONLint.com](https://jsonlint.com/) to validate your JSON  
📁 **File Location**: `/content/links.json`

---

**Remember**: After updating `content/links.json`, refresh your browser to see changes! No code editing needed. 🎉

