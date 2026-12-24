# Website checks

This report records the original five-page site before the individual offering and engagement model pages were added. Checks ran on 23 December 2026 in headless Google Chrome on Windows.

## Layout and assets

- Opened all five HTML files directly at 1920, 1440, 1280, 1024, 768, 430, 390 and 360 CSS pixels. The 40 page and width combinations passed the horizontal-overflow, text-clipping, local image decoding, font loading and internal anchor checks.
- Reviewed full-page desktop, tablet and phone captures at 1440, 768 and 390 pixels for all pages. Inspected the homepage hero, the separate compliance and What We Do sections and the seven-logo row at additional sizes.
- Checked the three manual slides, including an extra 320-pixel test. The controls remained at the same vertical position across slide changes. No automatic movement is used.
- Removed cross-origin font preload hints that failed under local file URLs. Both local fonts load from CSS. The mobile menu now starts collapsed before script initialization, which reduced initial layout shift.

## Behavior and accessibility

- Tested the skip link, sticky header, logo return, direct Product link, menu keyboard entry, Escape and focus return, service accordions, all five updated model anchors, EQIP capabilities link and demo and engagement interest selections at mobile and desktop sizes.
- Checked required inputs, malformed email and phone rejection, field-level messages, first-error focus, draft generation, URL encoding, change invalidation and consent. No real inquiry was sent.
- Exercised a local mock endpoint with an HTTP failure, a response without positive confirmation and an explicit success. Inputs remained intact in both failure cases and cleared on confirmation.
- Ran axe-core 4.14.1 on all five pages at 1440 and 390 pixels through a local HTTP server using WCAG A and AA tags through 2.2. No violations were reported. The homepage was retested after the final compliance changes.
- Automated checks do not establish full WCAG conformance. Physical devices, Safari, Firefox, screen readers, live email delivery and third-party social destinations remain outside this test run.

## Lighthouse

Lighthouse 13.9.1 used its mobile preset against a local HTTP server. Each row is one measured run for the corresponding page. The Home and Engagement Models runs include the updated five-model comparison.

| Page | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Cumulative layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 96 | 100 | 100 | 100 | 2.7 s | 0 |
| EQIP | 100 | 100 | 100 | 100 | 1.1 s | 0 |
| Offerings | 99 | 100 | 100 | 100 | 2.1 s | 0 |
| Engagement Models | 100 | 100 | 100 | 100 | 1.7 s | 0 |
| Contact Us | 100 | 100 | 100 | 100 | 1.1 s | 0.002 |

Performance varies with the machine and deployment. The server used here did not add compression or cache headers. Review production caching, transfer compression and image delivery once hosting is selected. See [Content and asset review](SOURCES.md) for publication decisions.

## Offering pages

Added on 23 December 2026 and checked through a local HTTP server in Chrome. Rebuilt the same day so each page has the same sections as the matching ANSR page without Featured Content, then checked again.

- Fetched all 25 pages and confirmed that every internal link, image, image candidate and same-site anchor resolves. Confirmed that the 20 Offerings menu links in main.js resolve and that no new page repeats an id. The home page’s three carousel slides each contain an h1. This predates the offering pages.
- Loaded the offering directory and the 20 offering pages at 360, 768, 1024 and 1440 pixels. All 84 combinations passed the horizontal-overflow, text-clipping and image-decoding checks. After the rebuild, the 20 offering pages passed the overflow and image checks again at the same widths (80 combinations).
- Reviewed full-page captures of category pages, service pages, the grouped finance layout and the marketing comparison at 1440 pixels, plus Talent Solutions at phone width.
- After the rebuild, reviewed Talent Sourcing, AI-led Screening, Workspace Strategy, Talent Solutions, Finance, Tax & Regulatory and the full Marketing as a Service page at 1440 pixels, and Marketing as a Service and Talent Sourcing at 375 pixels. Confirmed that every internal link, image and anchor still resolves, that each page has one h1 with no skipped heading levels, and that no page contains Featured Content, ANSR names or “N+” figures.
- Section labels in two-column text sections no longer inherit the larger paragraph size above 1220 pixels. This also corrects the Governance label on offerings.html.
- Opened the mobile menu and Offerings submenu on a service page. Confirmed that the current page is highlighted, that a menu link navigates and closes the menu and that no console errors appear. Opened the desktop menu on hover and confirmed that the directory links on offerings.html open their pages.
- axe-core and Lighthouse were not run on the new pages.

## Frameworks menu

Added on 23 December 2026 and checked through a local HTTP server in Chrome.

- The header item Product is now Frameworks, a dropdown with OpsSuite and, under TechSuite, EQIP and Prism. Frameworks has no page of its own, so the whole label is a button that opens the dropdown. The footer link that pointed to the EQIP page is now labelled EQIP. Added the OpsSuite and Prism placeholder pages.
- Confirmed that all 33 pages have the Frameworks menu with three links and that every internal link, image, anchor and contact interest value resolves.
- Loaded all 33 pages at 360, 776, 900, 1024 and 1440 pixels. All 165 combinations passed the horizontal-overflow check, and no header label wrapped onto two lines.
- The longer Frameworks label made the header too tight between 760 and 990 pixels. Labels wrapped and Frameworks touched the logo. In that range the menu gap is now 18 pixels, labels do not wrap and the Contact Us arrow is hidden. At least 28 pixels now separate the logo and the menu.
- Opened the Frameworks submenu on desktop and in the mobile menu. Confirmed that the current page is highlighted, that Arrow Down opens the menu and focuses OpsSuite, and that Escape closes it and returns focus. Tapping the label opens the submenu on mobile. On desktop, clicking a label or arrow right after hovering keeps the hover-opened submenu open, and a second click closes it. The Frameworks label matches the other header items in font, height and arrow spacing at 776, 900, 1024 and 1440 pixels. No console errors appeared.
- axe-core and Lighthouse were not run on the new pages.

## TechSuite pages

Added on 23 December 2026 and checked through a local HTTP server in Chrome.

- Built a full PRISM AI page in place of the placeholder and rebuilt the EQIP page from the PRISM AI and EQIP sites. The copy is rewritten. The EQIP hero diagram and the returns example were kept. Both pages share techsuite.css and a sticky row of section links.
- Added the PRISM AI Demo option to the contact form. contact.html?interest=prism selects it. The Frameworks menu now describes Prism as AI governance and marks it as the current page on prism.html.
- Reviewed full-page captures of both pages at 1440 pixels and checked the hero, diagram, trace view, capability stages and field results at 375 pixels.
- Loaded both pages and eight other pages at 360, 776, 900, 1024 and 1440 pixels. None overflowed horizontally. On phones and small tablets, the section links scroll sideways inside their row.
- Clicked the section links on a phone-sized screen. Each section starts 16 pixels below the sticky row, the link for the section in view is underlined, and the row scrolls to keep that link visible.
- The site checker found no broken links, images, anchors or contact interest values, and each new page has one h1 with no skipped heading levels. Every file requested by the two pages loaded.
- axe-core and Lighthouse were not run on the new pages.

## Home page frameworks section

Updated on 23 December 2026 and checked through a local HTTP server in Chrome.

- The nine-logo mosaic beside “Automate the work that slows you down” is now two panels. OpsSuite shows six products with new marks. TechSuite links to EQIP and PRISM AI. The eyebrow reads Woosper frameworks, and the button reads Explore Frameworks.
- At 1200 pixels and wider the panels sit beside the copy. Narrower screens show them below the copy. On phones the TechSuite panel moves below OpsSuite.
- The EQIP page was renamed from product.html to frameworks.html. Every page’s footer, the Frameworks menu and the home page links were updated. The menu marks EQIP as the current page on frameworks.html.
- Reviewed the section at 1440, 1200 and 1000 pixels in headless Chrome, and on a 375-pixel phone screen in the browser pane. With reduced motion every tile shows at once. Otherwise the tiles fade in when the section scrolls into view.
- Loaded all 33 pages at 360, 776, 900, 1024 and 1440 pixels. None overflowed horizontally, and every page links to frameworks.html. The site checker found no broken links, images, anchors or contact interest values, and the home page showed no console errors.
- axe-core and Lighthouse were not run.

## OpsSuite page

Added on 23 December 2026 and checked through a local HTTP server in Chrome.

- Replaced the OpsSuite placeholder with a full page: hero with the connected-suite diagram, sticky section links, product overview, a section for each of the six products with a sample screen and six features, shared platform features, a new-joiner example and a demo banner.
- Added the OpsSuite Demo option to the contact form. contact.html?interest=opssuite selects it. The Frameworks menu now describes OpsSuite as business operations, and the home page OpsSuite tiles open each product’s section.
- Reviewed the full page at 1440 pixels and the hero, ProjectPulse, Portfolio360 and AssistHub screens at 375 pixels. Shortened one AssistHub label that was cut off on phones.
- Clicked the section links on a phone-sized screen. Each section starts 16 pixels below the sticky row, and only the link for the section in view is underlined.
- Loaded all 33 pages at 360, 776, 900, 1024 and 1440 pixels. None overflowed horizontally. The site checker found no broken links, images, anchors or contact interest values, and the page has one h1 with no skipped heading levels. No console errors appeared.
- axe-core and Lighthouse were not run.

## BOOOT engagement model

Changed on 24 December 2026 and checked through the local server in Chrome.

- Renamed BOOT to BOOOT (Build–Own–Operate–Optimize–Transfer) on its page, the comparison page, the home page and the Engagement Models menu, and added an Optimize stage, checkpoint wording and FAQ. The page moved from boot.html to booot.html, and vercel.json redirects the old address on the live site.
- The five stages in the comparison card sit on one row at 776, 900, 1024, 1280 and 1440 pixels with no clipped labels, and stack vertically on phones.
- Loaded all 33 pages at 360, 776, 1024 and 1440 pixels. None overflowed horizontally. The site checker found no broken links, images or anchors.

## EQIP as a managed QA suite

Changed on 24 December 2026 and checked through the local server in Chrome.

- Added "managed QA suite" to the EQIP page title, hero label and introduction, evidence section and closing banner, the Frameworks menu, the home page tile and quality engineering item, the Offerings quality section, the QA-first Land & Expand pilot stage and the contact form's EQIP option.
- contact.html?interest=demo selects "EQIP Managed QA Suite Demo". The menu marks EQIP as current on its page.
- Loaded the EQIP, home, Offerings, QA-first and contact pages at 360, 776, 1024 and 1440 pixels. None overflowed horizontally, and the site checker found no broken links.

## Seasia Group footer link

Changed on 24 December 2026 and checked through the local server in Chrome.

- Added "Part of the Seasia Group of Companies" under the footer tagline on all 33 pages, linking to https://www.groupseasia.com/ with the same external-link arrow as LinkedIn. The link opens in a new tab, and screen readers announce “opens in a new tab”. Clicking it in Chrome opened the group’s site in a new tab and left the Woosper page in place.
- The link and its arrow stay together on one line at every width. Loaded all 33 pages at 360, 776, 1024 and 1440 pixels. None overflowed horizontally.

## Compliance Suite page

Added on 24 December 2026 and checked through the local server in Chrome.

- New page compliance-suite.html: hero with the compliance dial, sticky section links, the challenge, six coverage areas, a five-step process with the client's approval step, a sample compliance calendar, why Woosper, FAQ and a contact banner. It uses techsuite.css for shared framework parts and compliance.css for its own.
- Added Compliance Suite to the top of the Frameworks menu, above OpsSuite, and marked current on its page. Added the Compliance Suite option to the contact form; contact.html?interest=compliance selects it. The Finance, Tax & Regulatory page links to it from Compliance Advisory.
- Reviewed the full page at 1440 pixels and the hero, coverage cards and calendar at 375 pixels. Hid the calendar's entity tag on phones so its title fits.
- Clicked the section links on a phone-sized screen. Each section starts 16 pixels below the sticky row, and only the current link is underlined.
- Loaded all 34 pages at 360, 776, 900, 1024 and 1440 pixels. None overflowed horizontally. The site checker found no broken links, images, anchors or contact interest values, and the page has one h1 with no skipped heading levels.

## Compliance Suite content: compliance at company setup

Changed on 24 December 2026 at the client's request and checked through the local server in Chrome.

- Replaced the page content to present compliance handled as part of company setup. The hero uses the heading and paragraph the client supplied.
- The page now covers four areas: registrations, regulatory requirements, essential documentation and statutory filings. The process runs from plan to handover, the sample calendar became a setup checklist, and the FAQ, the why-Woosper cards and the closing banner match the new focus.
- The Frameworks menu describes Compliance Suite as compliance at setup. The Finance, Tax & Regulatory page now links to it from Legal Entity Setup instead of Compliance Advisory.
- On phones the checklist's status chips and counts were cut off at the right edge, because long item titles widened the card body. The body is now held to the card width, and item titles wrap on phones instead of being shortened.
- Loaded all 34 pages at 360, 776, 900, 1024 and 1440 pixels. None overflowed horizontally. Nothing inside the checklist or cards is clipped at any width; only the arrows between process steps extend past their cards, as designed. The site checker found no broken links, and contact.html?interest=compliance still selects Compliance Suite.
