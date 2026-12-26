# ToolVista release notes • 26 December 2026

Run npm ci and npm run build. The Cloudflare static output is out/. Preview before promoting. Keep the previous deployment for rollback.

## Release checks

Run `node scripts/check-export.mjs` from the project root after building. It compares the static routes with the sitemap and checks titles, descriptions, canonicals, Open Graph URLs, H1 counts, structured data syntax, internal destinations, manifest icons, robots and publisher configuration.

The December audit covered 38 routes at 320, 375, 390 and 1280 CSS pixels in desktop Chrome. Browser tests used a local static server and intercepted external requests. The consent test checked that GA4 and GTM were requested only after opting in. Confirm tag behavior and cookie removal separately with the production container.

| Homepage sample         | Performance | Accessibility | SEO |   LCP | Total blocking time |   CLS |
| ----------------------- | ----------: | ------------: | --: | ----: | ------------------: | ----: |
| Live before release     |          76 |            96 | 100 | 2.5 s |              720 ms |     0 |
| Local production export |          98 |           100 | 100 | 2.0 s |               50 ms | 0.007 |

These are single Lighthouse lab runs under different serving conditions. Repeat on the deployed URL and review field data before attributing a change to the release. Automated checks cannot establish WCAG compliance or AdSense eligibility.

Before promotion, test keyboard search and upload dialogs, the six category filters, theme selection, consent withdrawal, PDF merge and extraction, image resizing and invoice page breaks. Verify the sample invoice with 10% discount and 5% tax totals $1,606.50. Verify that a $100 payment at 4.99% plus $0.49 leaves $94.52. Check large inputs, invalid files and blocked storage.

## AdSense staging

1. Add toolvista.app in AdSense. Set NEXT_PUBLIC_ADSENSE_ID in the build environment to your ca-pub- ID with 16 digits. Leave NEXT_PUBLIC_ADS_ENABLED unset. Rebuild and deploy. Check the homepage google-adsense-account meta tag and /ads.txt against your AdSense account. Default builds omit both. Preserve other authorized sellers separately if you later add them.
2. Verify ownership and request review in AdSense. Verify the support email receives messages. Review the privacy notice against installed Google Tag Manager tags. Check that GA4 page_view is sent once per navigation after consent. Direct GA4 and GTM are both configured. Remove duplicate GA4 config in GTM if present. The analytics control only gates those two scripts. It does not prevent requests for thumbnails or ad scripts.
3. Before enabling ads, configure a Google-certified CMP for personalized ads in the EEA, UK and Switzerland. Test consent and withdrawal by region. The analytics prompt is not an advertising CMP. Check ad placement away from upload, download and copy controls. Avoid ads on sensitive input screens where possible.
4. After approval and consent testing, start with NEXT_PUBLIC_AD_CONTENT set to a real ten-digit display unit ID and NEXT_PUBLIC_ADS_ENABLED=true. Rebuild. Optional header/footer units use NEXT_PUBLIC_AD_HEADER and NEXT_PUBLIC_AD_FOOTER. Review Auto ads settings separately. Monitor layout shifts and disable ads by clearing the flag and rebuilding.

## Search and growth

Submit https://toolvista.app/sitemap.xml in Search Console. Inspect the homepage and primary tool pages. Compare selected canonical, crawled HTML and indexing status. A successful fetch does not prove indexing. Monitor mobile Core Web Vitals and compare search clicks, impressions and CTR by page, query and country over equivalent 28-day windows.

The six ?cat= links filter the same homepage and canonicalize to /. Keep them as filters. Create dedicated category URLs only with distinct useful content and demonstrated query demand. Update navigation, sitemap and breadcrumbs together.

Start with the invoice maker, fee calculator and image compressor. Review fee examples against regional terms and record review dates. Test exports on iOS and Android. Review visa photo rules against destination authorities. Review combined tools such as Salary/ROAS for separate user demand before changing URLs. Measure successful actions without recording user input, file names or document contents. Compare actual page RPM and page views after approval. No ranking or revenue is guaranteed.

References

- https://support.google.com/adsense/answer/12171612
- https://support.google.com/adsense/answer/13554116
- https://support.upwork.com/hc/en-us/articles/211062538-Learn-about-the-Freelancer-Service-Fee
