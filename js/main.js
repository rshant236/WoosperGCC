'use strict';

const header = document.querySelector('.site-header');
const menu = document.querySelector('#navigation');
const toggle = document.querySelector('.menu-toggle');
const desktop = matchMedia('(min-width: 760px)');
const frameworksMenu = menu.querySelector('#frameworks-menu');
const offeringsMenu = menu.querySelector('#offerings-menu');
const modelsMenu = menu.querySelector('#engagement-menu');

frameworksMenu.innerHTML = `
  <ul class="engagement-options frameworks-options">
    <li>
      <a href="opssuite.html"><strong>OpsSuite</strong><span>Business operations</span></a>
    </li>
    <li class="frameworks-group">
      <span class="frameworks-heading" id="techsuite-heading">TechSuite</span>
      <ul aria-labelledby="techsuite-heading">
        <li>
          <a href="frameworks.html"><strong>EQIP</strong><span>Managed QA suite</span></a>
        </li>
        <li>
          <a href="prism.html"><strong>Prism</strong><span>AI governance</span></a>
        </li>
      </ul>
    </li>
  </ul>`;

// The direct Offerings link also works without JavaScript or a web server.
offeringsMenu.innerHTML = `
  <ul class="wrap offerings-columns">
    <li class="offerings-feature">
      <a href="research-advisory.html">Plan Your India GCC
        <svg class="icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>
      </a>
      <p>Shortlist cities, benchmark costs and decide which work your center should own.</p>
    </li>
    <li class="offerings-list offerings-team">
      <a href="compliance-suite.html">Compliance Suite</a>
      <p>Handle registrations, filings and documentation as you set up your company.</p>
      <a href="talent-solutions.html">Hire and Grow Your Team</a>
      <p>Plan the roles you need, recruit for them and help your team develop.</p>
      <ul>
        <li><a href="talent-intelligence.html">Talent Benchmarking</a></li>
        <li><a href="total-rewards.html">Compensation &amp; Benefits</a></li>
        <li><a href="employer-branding.html">Talent Attraction</a></li>
        <li><a href="talent-sourcing.html">Talent Sourcing</a></li>
        <li><a href="ai-led-screening.html">AI Screening</a></li>
        <li><a href="employer-of-record.html">EOR Services</a></li>
        <li><a href="talent-management.html">Talent Development</a></li>
      </ul>
    </li>
    <li class="offerings-list offerings-office">
      <a href="workspace.html">Set Up Your Office</a>
      <p>Choose a site, fit it out and keep it running as you grow.</p>
      <ul>
        <li><a href="workspace-strategy.html">Space Planning</a></li>
        <li><a href="leasing-research.html">Office Leasing</a></li>
        <li><a href="workspace-design-insights.html">Interior Design</a></li>
        <li><a href="integrated-it-infrastructure.html">IT Infrastructure</a></li>
        <li><a href="build-construction.html">Office Fit-Out</a></li>
        <li><a href="hospitality-workspace-operations.html">Facilities Management</a></li>
      </ul>
    </li>
    <li class="offerings-operations">
      <a href="business-operations.html">Manage HR and Finance</a>
      <p>Handle the day-to-day work of running your center.</p>
      <ul>
        <li><a href="talent-lifecycle-management.html">HR Operations</a></li>
        <li><a href="finance-tax-regulatory.html">Financial Compliance</a></li>
      </ul>
    </li>
    <li class="offerings-marketing">
      <span class="offerings-heading">Build a Marketing Team</span>
      <ul>
        <li>
          <a class="offerings-mmb" href="mmb-intelligence.html">
            <img src="assets/logos/mmb-intelligence.svg" width="172" height="43" alt="Explore MMB Intelligence">
          </a>
        </li>
      </ul>
    </li>
  </ul>`;
modelsMenu.innerHTML = `
  <ul class="engagement-options">
    <li>
      <a href="bot.html"><strong>BOT</strong><span>Build–Operate–Transfer</span></a>
    </li>
    <li>
      <a href="bott.html"><strong>BOTT</strong><span>Build–Operate–Transform–Transfer</span></a>
    </li>
    <li>
      <a href="dedicated-managed-pod.html"><strong>Dedicated Managed Pod</strong><span>Virtual GCC</span></a>
    </li>
    <li>
      <a href="qa-first-land-and-expand.html"><strong>QA-first Land &amp; Expand</strong><span>Test automation pilot</span></a>
    </li>
    <li>
      <a href="booot.html"><strong>BOOOT</strong><span>Build–Own–Operate–Optimize–Transfer</span></a>
    </li>
  </ul>`;

const disclosures = [...menu.querySelectorAll('.nav-disclosure')].map(setupDisclosure);

function setupDisclosure(group) {
  const button = group.querySelector('.nav-disclosure-toggle');
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  let hoverTimer;
  let openedByHover = false;

  function setOpen(open, byHover = false) {
    clearTimeout(hoverTimer);
    openedByHover = open && byHover;
    if (open) {
      for (const other of disclosures) {
        if (other.group !== group) other.setOpen(false);
      }
      panel.scrollTop = 0;
    }
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }

  for (const link of panel.querySelectorAll('a')) {
    if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
  }
  button.hidden = false;
  // A click right after hovering keeps the hover-opened submenu open instead of closing it.
  button.addEventListener('click', () => setOpen(openedByHover || panel.hidden));
  group.addEventListener('pointerenter', event => {
    if (!desktop.matches || event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    if (panel.hidden) {
      hoverTimer = setTimeout(() => {
        // Keep keyboard focus visible if the pointer passes over another submenu.
        if (!disclosures.some(other => other.panel.contains(document.activeElement))) setOpen(true, true);
      }, 100);
    }
  });
  group.addEventListener('pointerleave', event => {
    if (!desktop.matches || event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    // Allow diagonal movement from the trigger to links at the sides.
    hoverTimer = setTimeout(() => {
      if (!group.contains(document.activeElement)) setOpen(false);
    }, 220);
  });
  group.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' && !panel.contains(event.target)) {
      event.preventDefault();
      setOpen(true);
      panel.querySelector('a').focus();
    }
  });
  group.addEventListener('focusout', event => {
    if (event.relatedTarget && !group.contains(event.relatedTarget)) setOpen(false);
  });
  return { group, button, panel, setOpen };
}

function setMenu(open) {
  if (!open) {
    for (const disclosure of disclosures) disclosure.setOpen(false);
  }
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = !desktop.matches && !open;
  if (open) menu.scrollTop = 0;
}

function updateNav() {
  const moveFocus = !desktop.matches && menu.contains(document.activeElement);
  toggle.hidden = desktop.matches;
  setMenu(false);
  if (moveFocus) toggle.focus();
}

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 6);
}

updateHeader();
updateNav();
addEventListener('scroll', updateHeader, { passive: true });
desktop.addEventListener('change', updateNav);
toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const open = disclosures.find(disclosure => !disclosure.panel.hidden);
  if (open) {
    if (open.panel.contains(document.activeElement)) open.button.focus();
    open.setOpen(false);
  } else if (!desktop.matches && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) {
    setMenu(false);
    return;
  }
  for (const disclosure of disclosures) {
    if (!disclosure.group.contains(event.target)) disclosure.setOpen(false);
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});

// Expand service destinations on first load, same-page links and history navigation.
const directory = document.querySelector('.service-directory');
if (directory) {
  function revealService() {
    const target = document.getElementById(location.hash.slice(1));
    if (!directory.contains(target)) return;
    const group = target.closest('details');
    if (!group) return;
    group.open = true;
    const destination = target === group ? group.querySelector('summary') : target;
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ block: 'start' });
  }
  revealService();
  addEventListener('hashchange', revealService);
  offeringsMenu.addEventListener('click', event => {
    if (event.target.closest('a')?.hash === location.hash) revealService();
  });
}

const hero = document.querySelector('.hero');
if (hero) {
  const slides = [...hero.querySelectorAll('.slide')];
  const controls = hero.querySelector('.hero-controls');
  const status = controls.querySelector('[aria-live]');
  let active = 0;
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const control = event.target.closest('button');
    if (!control) return;
    slides[active].hidden = true;
    active = (active + Number(control.dataset.step) + slides.length) % slides.length;
    const current = slides[active];
    current.hidden = false;
    controls.querySelector('b').textContent = String(active + 1).padStart(2, '0');
    controls.style.setProperty('--progress', (active + 1) / slides.length * 100 + '%');
    status.textContent = 'Slide ' + (active + 1) + ' of ' + slides.length + '. ' +
      current.querySelector('h1').innerText.replaceAll('\n', ' ');
  });
}

// Bring the framework tiles in once the board scrolls into view.
const suiteBoard = document.querySelector('.suite-board');
if (suiteBoard && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  suiteBoard.classList.add('animate');
  const suiteObserver = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    suiteBoard.classList.add('in-view');
    observer.disconnect();
  }, { threshold: 0.2 });
  suiteObserver.observe(suiteBoard);
}

const modelLinks = document.querySelectorAll('.model-jumps a');
if (modelLinks.length) {
  const showSelection = () => {
    for (const link of modelLinks) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  showSelection();
  addEventListener('hashchange', showSelection);
}

// Highlight the product section currently in view in the sticky section links.
const subnavLinks = [...document.querySelectorAll('.product-subnav a[href^="#"]')];
if (subnavLinks.length && 'IntersectionObserver' in window) {
  const subnavList = subnavLinks[0].closest('ul');
  const sections = subnavLinks.map(link => document.getElementById(link.hash.slice(1)));
  const inView = new Set();
  const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.isIntersecting ? inView.add(entry.target) : inView.delete(entry.target);
    const current = sections.find(section => inView.has(section));
    for (const link of subnavLinks) {
      if (current && link.hash === '#' + current.id) {
        link.setAttribute('aria-current', 'true');
        const left = link.offsetLeft, right = left + link.offsetWidth;
        if (left < subnavList.scrollLeft || right > subnavList.scrollLeft + subnavList.clientWidth) {
          subnavList.scrollTo({ left: left - 24, behavior: 'smooth' });
        }
      } else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

const form = document.querySelector('#inquiry');
if (form) prepareForm(form);

function prepareForm(form) {
  const fields = [...form.querySelectorAll('.fields input, .fields textarea, .fields select')];
  const submit = form.querySelector('button[type=submit]');
  const interest = form.elements.interest;
  const query = new URLSearchParams(location.search).get('interest');
  const status = form.querySelector('.status');
  const draft = form.querySelector('.draft');
  const draftText = form.querySelector('#draft-text');
  const openEmail = form.querySelector('#open-email');
  const endpoint = form.dataset.endpoint.trim();
  const email = form.dataset.email;
  const messages = {
    name: 'Enter your full name.',
    email: 'Enter a work email address, such as name@company.com.',
    company: 'Enter your company name.',
    interest: 'Choose an area of interest.',
    message: 'Tell us what you’d like to discuss.',
    consent: 'Confirm that Woosper may respond to your inquiry.'
  };

  if ([...interest.options].some(option => option.value === query)) interest.value = query;
  if (endpoint) {
    submit.querySelector('span').textContent = 'Send Inquiry';
    form.querySelector('#form-help').textContent = 'Complete the required fields to send us your inquiry.';
  }
  form.noValidate = true;
  submit.disabled = false;

  function announce(message, failed = false) {
    status.classList.toggle('failed', failed);
    status.textContent = message;
  }

  function validate(field) {
    const value = field.value.trim();
    let message = '';
    if (!field.validity.valid || (field.required && !value)) message = messages[field.name];
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = messages.email;
    if (field.type === 'tel' && value && (!/^[+\d() .-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))) {
      message = 'Enter a phone number with 7 to 15 digits, or leave it blank.';
    }
    document.getElementById(field.id + '-error').textContent = message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }

  fields.forEach(field => {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
      draft.hidden = true;
      draftText.value = '';
      openEmail.href = 'mailto:' + email;
      announce('');
    });
  });

  form.querySelector('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      announce('Draft copied. Paste it into an email to ' + email + '.');
    } catch {
      draftText.focus();
      draftText.select();
      announce('Your draft is selected. Use your device’s copy command.');
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      announce('Please correct the highlighted fields.', true);
      invalid[0].focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    for (const key of Object.keys(data)) data[key] = data[key].trim();
    data.consent = form.elements.consent.checked;
    if (!endpoint) {
      const subject = 'Woosper inquiry – ' + interest.selectedOptions[0].text;
      const body = [data.message, '', data.name, [data.title, data.company].filter(Boolean).join(', '),
        data.email, data.phone].filter(line => line !== undefined).join('\r\n').trim();
      draftText.value = 'Subject: ' + subject + '\n\n' + body;
      openEmail.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      draft.hidden = false;
      announce('Draft ready. Nothing has been sent. Review it below and send it to ' + email + ' in your email app.');
      draftText.focus();
      return;
    }

    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    announce('Sending your inquiry…');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error('Unconfirmed');
      form.reset();
      fields.forEach(field => field.removeAttribute('aria-invalid'));
      announce('Thank you. Woosper received your inquiry.');
    } catch {
      announce('We couldn’t confirm delivery. Your entries are still here. Try again or contact ' + email + '.', true);
    } finally {
      form.removeAttribute('aria-busy');
      submit.disabled = false;
    }
  });
}
