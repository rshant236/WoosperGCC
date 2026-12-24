# Woosper GCC

Open [index.html](index.html) in a current browser. All fonts, images, icons, styles and scripts load from this directory. No installation, framework, build step, server or network connection is required to browse the site. An email client or webmail is needed to send an inquiry using the default workflow.

The site is live at [woosper-gcc.vercel.app](https://woosper-gcc.vercel.app).

## Project structure

```text
WoosperGCC/
├── *.html                        35 standalone pages, listed under Pages below
├── css/
│   ├── variables.css             Theme colors, font declarations and shared measurements
│   ├── style.css                 Shared components
│   ├── responsive.css            Breakpoints
│   ├── techsuite.css             Hero and section links for EQIP, PRISM AI and OpsSuite, and the case study results panel
│   ├── case-study.css            EQIP and PRISM AI case study pages
│   ├── opssuite.css              OpsSuite page
│   ├── compliance.css            Corporate Compliances page
│   ├── marketing.css             Build a Marketing Team page, including the MMB Intelligence product section
│   └── mmb-intelligence.css      MMB Intelligence page
├── js/
│   └── main.js                   Menus, current page, mobile navigation, slides and contact form
├── assets/
│   ├── fonts/                    Manrope and Inter (WOFF2) with their licenses
│   ├── icons/                    Favicon
│   ├── images/                   Page photography and artwork (WebP, SVG)
│   │   └── offerings/            Artwork for the offering pages
│   ├── leadership/               Leadership portraits
│   └── logos/                    Woosper, product, client and certification logos
├── README.md                     This guide
├── SOURCES.md                    Content and asset sources, and decisions to confirm
└── QA.md                         Quality checks
```

Page-specific stylesheets load after responsive.css. There is no build step: edit the files directly.

## Deployment

The Vercel project woosper-gcc deploys from this repository. Every push to main updates the live site, and pushes to other branches get their own preview link. The site is plain static files, so any static host works. On Vercel, use the Other framework preset with no build command and the repository root as the output directory. [.vercelignore](.vercelignore) keeps the Markdown notes off the website, and [vercel.json](vercel.json) redirects the old boot.html address to booot.html. The packaged `Woosper-GCC.zip` is not stored in the repository.

## Pages

| Page | Purpose |
| --- | --- |
| [Home](index.html) | GCC overview, operating experience, offerings, delivery models, the OpsSuite and TechSuite frameworks and leadership |
| [EQIP](frameworks.html) | EQIP, Woosper’s managed QA suite: how it captures, connects and validates business and software knowledge, with its 11 capabilities, use cases, a worked change example, field results and demo inquiry. A case study section links to the EQIP case study |
| [EQIP Case Study](eqip-case-study.html) | Faster testing and fewer escaped defects on a 50-module real estate SaaS platform: key results, snapshot, the challenge, the four-stage approach, time saved by activity, quality and defect measures, lessons and why work with us |
| [OpsSuite](opssuite.html) | The six OpsSuite products, PeopleHub, ProjectPulse, Portfolio360, FinCore, AssistHub and AssetTrack, with their features, sample screens, shared platform, a new-joiner example and demo inquiry |
| [Corporate Compliances](compliance-suite.html) | Compliance handled during company setup: the challenge, the four areas covered (registrations, regulatory requirements, documentation and statutory filings), the plan-to-handover process with client approval, a sample setup checklist, why Woosper, FAQ and inquiry |
| [PRISM AI](prism.html) | MoogleLabs’ AI governance platform: the visibility problem, observe–evaluate–govern platform, nine capabilities, governed agent flow, value, enterprise readiness, a case study section that links to the PRISM AI case study, and demo inquiry |
| [PRISM AI Case Study](prism-case-study.html) | From alert to root cause in one place, a representative scenario: target figures, about PRISM AI, the challenge, the four-stage approach, target results against an assumed baseline, story from the field and why work with us |
| [MMB Intelligence](mmb-intelligence.html) | Make My Brand Labs' AI-powered brand analysis and how a GCC marketing team can use the recommendations. No longer linked from the menu: the Build a Marketing Team page now presents MMB Intelligence in its product section. |
| [Engagement Models](engagement-models.html) | Side-by-side comparison and links to each model’s stages, responsibilities and handover or expansion decisions |
| [Contact Us](contact.html) | Inquiry form, contact details and the [local privacy notice](contact.html#privacy) |

### Offering pages

There is no separate Offerings page: the Offerings menu label opens the menu, the home page has an Offerings section (`index.html#offerings`), and `vercel.json` redirects the old `offerings.html` address there. Each item in the Offerings menu has its own page. Each page has the same sections as the matching ANSR offering page, apart from ANSR’s Featured Content article listings, which are left out. The copy is original Woosper text. The menu also lists [Corporate Compliances](compliance-suite.html) as the first link under Hire and Grow Your Team. That page has its own layout and is described under [Pages](#pages). The Build a Marketing Team heading links to [Marketing as a Service](marketing-as-a-service.html).

- **Category pages** (Workspace, Talent Solutions, Business Operations): hero, areas of expertise cards that link to each service, contact banner. Research & Advisory adds a Benefits section and its areas are not linked.
- **Workspace services**: hero, a written overview, contact banner.
- **Talent services and Talent Lifecycle Management**: hero, capability rows that alternate artwork and text, Benefits (except Talent Intelligence and Employer Branding), contact banner. AI-led Screening also shows the leadership team, read from the home page’s list when the pages are generated.
- **Finance, Tax & Regulatory**: hero, finance, tax and regulatory service groups, Benefits, contact banner.
- **Marketing as a Service** (titled Build a Marketing Team): hero with a Pexels photo of a marketing team (credited in SOURCES), the four capability pods, comparison with hiring or an agency, statement, how it works, governance with the operating rhythm, 90-day pilot, AI-native approach, MMB Intelligence product overview, why Woosper, contact banner.

| Category | Service pages |
| --- | --- |
| [Research & Advisory](research-advisory.html) | None. The category page covers advisory, benchmarking, market, location, talent and peer research. |
| [Workspace](workspace.html) | [Workspace Strategy](workspace-strategy.html), [Leasing & Research](leasing-research.html), [Workspace Design & Insights](workspace-design-insights.html), [Build & Construction](build-construction.html), [Integrated IT Infrastructure](integrated-it-infrastructure.html), [Hospitality & Workspace Operations](hospitality-workspace-operations.html) |
| [Talent Solutions](talent-solutions.html) | [Talent Intelligence](talent-intelligence.html), [Employer Branding](employer-branding.html), [Talent Sourcing](talent-sourcing.html), [AI-led Screening](ai-led-screening.html), [Employer of Record](employer-of-record.html), [Total Rewards](total-rewards.html), [Talent Management](talent-management.html) |
| [Business Operations](business-operations.html) | [Finance, Tax & Regulatory](finance-tax-regulatory.html), [Talent Lifecycle Management](talent-lifecycle-management.html) |
| [Marketing as a Service](marketing-as-a-service.html) | None. The page is titled Build a Marketing Team, the heading that links to it in the Offerings menu, and showcases MMB Intelligence in a product section. |

### Engagement model pages

The Engagement Models dropdown links to [BOT](bot.html), [BOTT](bott.html), [Dedicated Managed Pod](dedicated-managed-pod.html), [QA-first Land & Expand](qa-first-land-and-expand.html) and [BOOOT](booot.html). The main Engagement Models link opens the comparison page.

### Framework pages

The Frameworks dropdown links to [OpsSuite](opssuite.html) and, under a TechSuite heading, to [EQIP](frameworks.html) and [Prism](prism.html). The Frameworks label opens the dropdown rather than a page. The EQIP page is saved as frameworks.html. The dropdown needs JavaScript, so the footer also links to EQIP. The header and footer show "A Seasia Group Company" under the Woosper logo. In the footer the line links to the [Seasia Group](https://www.groupseasia.com/) site.

On the home page, the Woosper frameworks section shows two panels. OpsSuite lists PeopleHub, ProjectPulse, Portfolio360, FinCore, AssistHub and AssetTrack, and each tile opens that product’s section on opssuite.html. TechSuite links to EQIP and PRISM AI. The OpsSuite marks are inline SVG in index.html, and their colors are set in style.css. The section’s Explore Frameworks button opens frameworks.html. The OpsSuite page links [techsuite.css](css/techsuite.css) for its hero and section links, then [opssuite.css](css/opssuite.css) for its own parts. Each product’s screen is HTML with invented sample data and is labeled as illustrative.

The EQIP and PRISM AI pages share [techsuite.css](css/techsuite.css), linked after responsive.css. Below each hero, a sticky row of section links stays under the header. [main.js](js/main.js) underlines the section in view and scrolls the row on narrow screens so the current link stays visible. The PRISM AI logo is inline SVG in prism.html. Both hero diagrams and the PRISM AI trace view are drawn in HTML and SVG, so they need no image files.

All 36 pages are standalone HTML. Navigation and footer markup are present in each file so they work when opened directly. Apply changes to these shared areas across every HTML file. The Frameworks, Offerings and Engagement Models submenus are defined in [main.js](js/main.js), which also highlights the current page and handles mobile navigation, manual slides, form validation and draft preparation. The theme, font declarations and shared measurements live in [variables.css](css/variables.css). See [style.css](css/style.css) for components and [responsive.css](css/responsive.css) for breakpoints. The accordions use native HTML details and summary elements.

## Contact form

By default, **Prepare Email** validates the entries and creates a local draft. **Open Email App** hands the draft to the visitor’s email client. They review it and choose whether to send. **Copy Draft** also works with webmail and provides a fallback for long messages. No delivery is reported in draft mode. The page does not store form data in web storage or transmit it to a server. Clients may impose their own limits on mailto links.

The `interest` query parameter accepts `strategy`, `establishment`, `offerings`, `models`, `compliance`, `opssuite`, `demo`, `prism` or `general`. For example, [contact.html?interest=demo](contact.html?interest=demo) selects the EQIP demo and [contact.html?interest=prism](contact.html?interest=prism) selects the PRISM AI demo.

### Connect an inquiry endpoint

1. Confirm the receiving team and its contact details. Update the visible addresses, mailto links and the form’s `data-email` attribute together.
2. Host the site over HTTPS. In [contact.html](contact.html), set `data-endpoint` on `#inquiry` to an approved endpoint, for example `/api/inquiries`. Leave it empty for email drafts. A nonempty value enables direct submission. Update the visible privacy notice and metadata to describe the actual processing before enabling this mode.
3. Accept a JSON POST with the fields below. Validate required values and consent on the server, apply abuse protection and limit access to submitted data. Keep provider credentials on the server.
4. Return a 2xx JSON response containing `{"success":true}` only after the server accepts the inquiry. Other responses, invalid JSON, connection errors and timeouts keep the entries available for correction or retry.

| Field | Type | Required |
| --- | --- | --- |
| name, company | String up to 120 characters each | Yes |
| email | Email address up to 254 characters | Yes |
| title | String up to 120 characters | No |
| phone | String with 7–15 digits and common separators | No |
| interest | One of the values above | Yes |
| message | String up to 1200 characters | Yes |
| consent | Boolean true | Yes |

## Publishing checklist

- Review [Content and asset sources](SOURCES.md), especially the open brand, contact, ownership, compliance and portrait decisions.
- Copy all HTML files and the complete `assets`, `css` and `js` directories to the same public directory. Preserve the font license files.
- Once the final hostname is known, replace relative Open Graph image paths with absolute HTTPS URLs and add the canonical and Open Graph page URLs for that deployment.
- Serve the correct MIME types for WOFF2, SVG, WebP, JavaScript and CSS. Configure response compression, caching and appropriate security headers on the host.
- Review the deployed form and privacy policy, test the receiving channel and check social previews. Confirm the organization permits publication of the brand and experience marks.

See [Quality assurance](QA.md) for browser, interaction and Lighthouse results.
