# DEPLOYMENT_CHECKLIST.md

## Pre-Flight Configuration
- [ ] **Find & Replace Placeholders**: 
  - Search repository for `YOUR_DOMAIN` and replace with your actual domain name.
  - Search repository for `YOUR_GITHUB_URL`, `YOUR_LINKEDIN_URL`, `YOUR_WEBSITE`, and `YOUR_EMAIL`.
- [ ] **Upload Assets**:
  - Add `favicon.ico` to the root directory.
  - Add `apple-touch-icon.png` to the root.
  - Create and configure `site.webmanifest`.
  - Add `og-image.png` to `/assets/og-image.png` for social sharing previews.
- [ ] **Update Missing Attributes**: Run a final scan for image `width`/`height` optimizations if new content was added organically.

## Deployment Phase
- [ ] **GitHub Push**: Ensure all source code is pushed to your primary main repository.
- [ ] **Vercel Connection**: Link the GitHub repository within Vercel. Ensure Output directories are accurately set depending on whether you port this to a build step.
- [ ] **Domain Connection**: Connect your custom domain in Vercel.

## Post-Deployment Validation
- [ ] **Test Metadata**: Run the live domain through the Twitter/X Card Validator and Facebook Sharing Debugger to verify the `og-image.png` is displayed perfectly.
- [ ] **Verify `robots.txt`**: Visit `yourdomain.com/robots.txt` and confirm search spiders recognize the `Allow` flags and correctly ignore the admin prototypes.
- [ ] **Submit Sitemap**: Submit `sitemap.xml` directly to Google Search Console to spur indexation.
- [ ] **Final Accessibility Check**: Run Lighthouse via Chrome DevTools and enforce a score >95 across Mobile & Desktop priorities.
