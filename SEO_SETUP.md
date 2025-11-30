# SEO Setup Guide for Yamato Seika Website

## Overview
This guide will help you get your website `www.yamatoseikaarai.com` indexed by Google and improve its search engine visibility.

## What We've Already Implemented

### 1. Enhanced Metadata (app/layout.tsx)
- ✅ Comprehensive meta tags
- ✅ Open Graph tags for social media
- ✅ Twitter Card tags
- ✅ Proper robots directives
- ✅ Canonical URLs
- ✅ Keywords and descriptions

### 2. SEO Files
- ✅ `public/robots.txt` - Tells search engines how to crawl your site
- ✅ `public/sitemap.xml` - Helps search engines discover your pages
- ✅ `app/sitemap.ts` - Dynamic sitemap generation
- ✅ `app/robots.ts` - Dynamic robots.txt generation

## Next Steps to Get Indexed by Google

### Step 1: Set Up Google Search Console

1. **Go to Google Search Console**: https://search.google.com/search-console

2. **Add Your Property**:
   - Click "Add Property"
   - Enter your domain: `www.yamatoseikaarai.com`
   - Choose "Domain" property type (recommended)

3. **Verify Ownership**:
   - Google will provide you with a verification code
   - Copy the verification code
   - Update the `verification.google` field in `app/layout.tsx`:
     ```typescript
     verification: {
       google: 'your-actual-verification-code-here',
     },
     ```

### Step 2: Submit Your Sitemap

1. In Google Search Console, go to "Sitemaps" in the left sidebar
2. Add your sitemap URL: `https://www.yamatoseikaarai.com/sitemap.xml`
3. Click "Submit"

### Step 3: Request Indexing

1. In Google Search Console, go to "URL Inspection"
2. Enter your homepage URL: `https://www.yamatoseikaarai.com/`
3. Click "Request Indexing"

### Step 4: Additional SEO Optimizations

#### Update Content with Keywords
Make sure your website content includes relevant keywords:
- Fresh fruits
- Vegetables
- Organic produce
- Local delivery
- 大和青果 (Japanese)
- 新鮮な果物 (Fresh fruits in Japanese)
- 野菜 (Vegetables in Japanese)

#### Add Structured Data (Optional but Recommended)
Consider adding JSON-LD structured data for:
- Business information
- Product listings
- Contact information

#### Create More Content
Consider adding:
- Blog posts about fresh produce
- Seasonal fruit/vegetable guides
- Recipe ideas
- About your business story

### Step 5: Monitor Performance

1. **Check Indexing Status**:
   - In Google Search Console, go to "Coverage"
   - Monitor for any indexing errors

2. **Track Search Performance**:
   - Go to "Performance" in Google Search Console
   - Monitor clicks, impressions, and CTR

3. **Check for Mobile Usability**:
   - Go to "Mobile Usability" to ensure your site works well on mobile

## Timeline Expectations

- **Immediate**: Google will start crawling your site within hours
- **1-2 weeks**: Initial indexing may occur
- **1-2 months**: Full indexing and ranking establishment
- **Ongoing**: Continue monitoring and optimizing

## Additional Tips

### 1. Speed Up Indexing
- Share your website on social media
- Create backlinks from other websites
- Submit to local business directories

### 2. Local SEO (Important for Food Business)
- Create Google My Business listing
- Add your business to local directories
- Encourage customer reviews

### 3. Technical SEO
- Ensure your site loads quickly
- Make sure it's mobile-friendly
- Use descriptive image alt tags
- Create descriptive page titles

### 4. Content Strategy
- Regularly update your website content
- Add seasonal produce information
- Include customer testimonials
- Add photos of your products

## Troubleshooting

### If Your Site Still Doesn't Appear in Google:

1. **Check if it's indexed**:
   - Search: `site:www.yamatoseikaarai.com` in Google

2. **Check for errors in Google Search Console**:
   - Look for crawl errors
   - Check for mobile usability issues

3. **Verify your robots.txt**:
   - Visit: `https://www.yamatoseikaarai.com/robots.txt`

4. **Check your sitemap**:
   - Visit: `https://www.yamatoseikaarai.com/sitemap.xml`

## Contact Information

If you need help with any of these steps, you can:
- Check Google Search Console help documentation
- Contact Google Search Console support
- Consider hiring an SEO specialist for ongoing optimization

## Files Modified/Created

- ✅ `app/layout.tsx` - Enhanced metadata
- ✅ `public/robots.txt` - Static robots file
- ✅ `public/sitemap.xml` - Static sitemap
- ✅ `app/sitemap.ts` - Dynamic sitemap generation
- ✅ `app/robots.ts` - Dynamic robots generation
- ✅ `SEO_SETUP.md` - This guide

Remember: SEO is a long-term process. Be patient and consistent with your optimization efforts! 