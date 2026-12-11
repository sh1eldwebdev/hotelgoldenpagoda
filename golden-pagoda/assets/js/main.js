/* =========================================================
   Hotel Golden Pagoda — interactions (vanilla JS, no deps)
   ========================================================= */
(() => {
const H = window.HGP, C = H.config;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ROOT = document.body.dataset.root || "";
const PAGE = document.body.dataset.page || "";
const P = (k, w, h) => H.img(H.photos[k] || k, w, h);

/* ---------- Icons ---------- */
const sv = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const I = {
  logo: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M24 3v4"/><path d="M24 7l-9 7h18z" fill="currentColor" fill-opacity=".15"/><path d="M11 14h26"/><path d="M14 14v6M34 14v6"/><path d="M9 20h30l-4 5H13z" fill="currentColor" fill-opacity=".15"/><path d="M15 25v8M33 25v8"/><path d="M7 33h34l-4 5H11z" fill="currentColor" fill-opacity=".15"/><path d="M13 38v6M35 38v6M5 44h38"/><path d="M21 44v-7h6v7"/></svg>`,
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: sv('<path d="M15 18l-6-6 6-6"/>'),
  right: sv('<path d="M9 18l6-6-6-6"/>'),
  cal: sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  phone: sv('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  mail: sv('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>'),
  pin: sv('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  shield: sv('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'),
  tag: sv('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>'),
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z"/></svg>`,
  check: sv('<path d="M20 6L9 17l-5-5"/>'),
  search: sv('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
  size: sv('<path d="M3 9V3h6M21 15v6h-6M3 3l7 7M21 21l-7-7"/>'),
  bed: sv('<path d="M2 18v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7M2 14h20M2 18v2M22 18v2"/><path d="M6 9V6h5v3"/>'),
  eye: sv('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'),
  car: sv('<path d="M5 17h14M5 17a2 2 0 1 1-4 0v-5l2-6h18l2 6v5a2 2 0 1 1-4 0"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
  plane: sv('<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'),
  train: sv('<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21l-2-4M16 21l2-4M8 14h.01M16 14h.01"/>'),
  bus: sv('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 11h18M7 21v-4M17 21v-4M7 14h.01M17 14h.01"/>'),
  doc: sv('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'),
  alert: sv('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>`,
  insta: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
  fb: sv('<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
  ta: sv('<circle cx="7" cy="13" r="4"/><circle cx="17" cy="13" r="4"/><path d="M2 8h20M7 13h.01M17 13h.01M12 8l-1.5 3.5M12 8l1.5 3.5"/>'),
  g: sv('<path d="M21 12.2c0-.7-.1-1.3-.2-2H12v3.8h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3A9 9 0 0 0 21 12.2z"/><path d="M12 21c2.6 0 4.7-.9 6.3-2.3l-3-2.4c-.9.6-2 .9-3.3.9-2.5 0-4.6-1.7-5.4-4H3.5v2.5A9 9 0 0 0 12 21z"/><path d="M6.6 13.2a5.4 5.4 0 0 1 0-3.4V7.3H3.5a9 9 0 0 0 0 8.4z"/><path d="M12 6.6c1.4 0 2.7.5 3.7 1.4l2.7-2.7A9 9 0 0 0 3.5 7.3l3.1 2.5c.8-2.4 2.9-4 5.4-3.2z"/>'),
  // Amenity icons
  wifi: sv('<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 20h.01"/>'),
  dining: sv('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>'),
  service: sv('<path d="M2 18h20M4 18a8 8 0 0 1 16 0M12 6V4M10 4h4"/>'),
  rooftop: sv('<path d="M8 22h8M12 15v7M5 3h14l-3 7a4 4 0 0 1-8 0z"/><path d="M6.3 6h11.4"/>'),
  desk: sv('<circle cx="12" cy="12" r="9"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>'),
  power: sv('<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>'),
  laundry: sv('<rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M7 6h.01M10 6h.01"/>'),
  heater: sv('<path d="M12 2c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1-.5-2-.5-2s3 2 3 6a4.5 4.5 0 0 1-9 0c0-3 2-5 2-5"/><path d="M5 22h14"/>'),
  tv: sv('<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 22h8M12 18v4"/>'),
  kettle: sv('<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>'),
  shower: sv('<path d="M4 4l2.5 2.5M13.5 6.5l-7 7M17 11h.01M14 14h.01M11 17h.01M20 8h.01M20 14h.01M17 17h.01M14 20h.01M6.5 6.5a5 5 0 0 1 7 0"/>'),
  bath: sv('<path d="M4 12h16a1 1 0 0 1 1 1v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2a1 1 0 0 1 1-1zM6 12V5a2 2 0 0 1 2-2h1M6 20l-1 2M18 20l1 2"/>'),
  safe: sv('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 9v1M12 14v1M9 12h1M14 12h1"/>'),
  towel: sv('<path d="M6 3h12v18H6zM6 8h12M10 12h4"/>'),
  phoneI: sv('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'),
  minibar: sv('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14M8 6v1M8 13v3"/>'),
  view: sv('<path d="M8 3l4 8 5-5 5 15H2z"/>'),
  sofa: sv('<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0zM4 18v2M20 18v2"/>'),
  robe: sv('<path d="M8 2l4 4 4-4 5 4-2 5-2-1v12H7V10l-2 1-2-5z"/>'),
  mountain: sv('<path d="M8 3l4 8 5-5 5 15H2z"/>'),
  temple: sv('<path d="M12 2l3 3H9zM5 9h14l-2-4H7zM6 9v4M18 9v4M3 13h18l-2 3H5zM7 16v6M17 16v6M2 22h20"/>'),
  paw: sv('<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.8 1.2A6 6 0 0 0 4 17a3 3 0 0 1 5-7z"/>'),
  leaf: sv('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>'),
  snow: sv('<path d="M12 2v20M17 5l-5 5-5-5M17 19l-5-5-5 5M2 12h20M5 7l5 5-5 5M19 7l-5 5 5 5"/>'),
  compass: sv('<circle cx="12" cy="12" r="9"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>'),
  home: sv('<path d="M3 10l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 22V12h6v10"/>'),
  building: sv('<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>'),
  heart: sv('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
  send: sv('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
  up: sv('<path d="M18 15l-6-6-6 6"/>'),
  ext: sv('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>'),
  refresh: sv('<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>')
};
I.phoneAmen = I.phoneI;
H.icons = I;
const catIcon = { Spiritual: I.temple, Heritage: I.building, Wildlife: I.paw, Nature: I.leaf, Alpine: I.snow, Adventure: I.compass, Village: I.home, Town: I.pin };

/* ---------- Header / Drawer / Footer ---------- */
const NAV = [
  { k: "home", t: "Home", h: "index.html" },
  { k: "about", t: "About Us", h: "about.html" },
  { k: "rooms", t: "Rooms", h: "rooms.html" },
  { k: "explore", t: "Explore Sikkim", h: "explore.html" },
  { k: "contact", t: "Contact Us", h: "contact.html" },
  { k: "live", t: "Live Conditions", h: "live-conditions.html", live: true }
];
const section = PAGE.split("-")[0];

function buildChrome() {
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
  <div class="container">
    <a class="brand" href="${ROOT}index.html" aria-label="Hotel Golden Pagoda — Home">${I.logo}
      <span><span class="brand-name">Golden Pagoda</span><span class="brand-sub">Hotel · M.G. Marg · Gangtok</span></span></a>
    <nav class="nav" aria-label="Primary">
      ${NAV.map(n => `<a class="nav-link ${section === n.k ? "active" : ""}" href="${ROOT}${n.h}">${n.live ? '<i class="live-dot"></i>' : ""}${n.t}</a>`).join("")}
    </nav>
    <div class="header-cta">
      <a class="header-phone" href="tel:${C.phoneHref}">${I.phone}${C.phone}</a>
      <a class="btn btn-sm" href="#" data-book>Book Now</a>
      <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
  </div>`;
  document.body.prepend(header);

  const drawer = document.createElement("div");
  drawer.className = "drawer";
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = NAV.map((n, i) => `<a class="d-link" style="transition-delay:${.15 + i * .06}s" href="${ROOT}${n.h}"><small>0${i + 1}</small>${n.t}</a>`).join("") +
    `<div class="d-foot"><a href="tel:${C.phoneHref}">${C.phone}</a><a href="mailto:${C.email}">${C.email}</a><span>${C.address}</span></div>
     <a class="btn btn-gold" style="margin-top:30px;align-self:flex-start" href="#" data-book>Book Your Stay ${I.arrow}</a>`;
  header.after(drawer);

  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const burger = $(".burger", header);
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    drawer.setAttribute("aria-hidden", !open);
  });
  $$("a", drawer).forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 40);
    $(".fab .top")?.classList.toggle("show", scrollY > 700);
    $(".mobile-book")?.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
  <div class="container">
    <div class="f-top">
      <div>
        <a class="brand" href="${ROOT}index.html">${I.logo}<span><span class="brand-name">Golden Pagoda</span><span class="brand-sub">Hotel · M.G. Marg · Gangtok</span></span></a>
        <p style="max-width:340px">A warm Sikkimese welcome in the heart of Gangtok — steps from M.G. Marg's cafés, monasteries and mountain views.</p>
        <div class="socials">
          <a href="${C.socials.instagram}" aria-label="Instagram">${I.insta}</a>
          <a href="${C.socials.facebook}" aria-label="Facebook">${I.fb}</a>
          <a href="${C.socials.tripadvisor}" aria-label="Tripadvisor">${I.ta}</a>
          <a href="${C.socials.google}" aria-label="Google reviews">${I.g}</a>
        </div>
      </div>
      <div><h4>The Hotel</h4><ul>
        <li><a href="${ROOT}about.html">Our Story</a></li>
        <li><a href="${ROOT}rooms.html">Rooms & Suites</a></li>
        ${H.rooms.map(r => `<li><a href="${ROOT}rooms/${r.slug}.html">${r.name}</a></li>`).join("")}
        <li><a href="${ROOT}index.html#amenities">Amenities</a></li>
      </ul></div>
      <div><h4>Explore</h4><ul>
        <li><a href="${ROOT}explore.html">Explore Sikkim</a></li>
        ${H.districts.map(d => `<li><a href="${ROOT}explore/${d.slug}.html">${d.name}</a></li>`).join("")}
        <li><a href="${ROOT}live-conditions.html">Live Weather & Roads</a></li>
      </ul></div>
      <div><h4>Get in Touch</h4><ul class="f-contact">
        <li>${I.pin}<span>${C.address}</span></li>
        <li>${I.phone}<a href="tel:${C.phoneHref}">${C.phone}</a></li>
        <li>${I.mail}<a href="mailto:${C.email}">${C.email}</a></li>
        <li>${I.clock}<span>Front desk open 24 × 7</span></li>
      </ul>
      <a class="btn btn-gold btn-sm" style="margin-top:14px" href="#" data-book>Check Availability</a></div>
    </div>
    <div class="f-bottom">
      <span>© ${new Date().getFullYear()} Hotel Golden Pagoda, M.G. Marg, Gangtok. All rights reserved.</span>
      <nav><a href="${ROOT}contact.html#privacy">Privacy Policy</a><a href="${ROOT}contact.html#terms">Terms & Conditions</a><a href="${ROOT}sitemap.xml">Sitemap</a></nav>
    </div>
    <div class="f-big" aria-hidden="true">Golden Pagoda</div>
  </div>`;
  document.body.append(footer);

  const fab = document.createElement("div");
  fab.className = "fab";
  fab.innerHTML = `<button class="top" aria-label="Back to top">${I.up}</button>
    <a class="wa" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent("Hello Hotel Golden Pagoda, I'd like to enquire about a stay.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.whatsapp}</a>`;
  document.body.append(fab);
  $(".top", fab).addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const mb = document.createElement("div");
  mb.className = "mobile-book";
  mb.innerHTML = `<a class="call" href="tel:${C.phoneHref}" aria-label="Call hotel">${I.phone}</a><a class="btn" href="#" data-book>Book Now ${I.arrow}</a>`;
  document.body.append(mb);

  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.append(toast);
  onScroll();
}
function showToast(msg) {
  const t = $(".toast");
  t.innerHTML = I.check + `<span>${msg}</span>`;
  t.classList.add("show");
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 4200);
}
H.toast = showToast;

/* ---------- Booking (eZee redirect with date carry-over) ---------- */
const iso = d => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
function bookingUrl(ci, co, adults) {
  const b = C.booking, u = new URL(b.url);
  if (ci) u.searchParams.set(b.checkInParam, ci);
  if (co) u.searchParams.set(b.checkOutParam, co);
  if (adults) u.searchParams.set(b.adultsParam, adults);
  return u.toString();
}
function initBookingForms() {
  $$("form[data-booking]").forEach(form => {
    const ci = $("[name=checkin]", form), co = $("[name=checkout]", form), ad = $("[name=adults]", form);
    const err = $(".booking-error", form.parentElement) || $(".booking-error", form);
    const today = new Date();
    ci.min = iso(today); ci.value = ci.value || iso(addDays(today, 1));
    co.min = iso(addDays(new Date(ci.value), 1)); co.value = co.value || iso(addDays(today, 3));
    ci.addEventListener("change", () => {
      const min = addDays(new Date(ci.value), 1);
      co.min = iso(min);
      if (new Date(co.value) <= new Date(ci.value)) co.value = iso(min);
      updateNights();
    });
    co.addEventListener("change", updateNights);
    function updateNights() {
      const n = Math.round((new Date(co.value) - new Date(ci.value)) / 864e5);
      const el = $(".nights", form); if (el) el.textContent = n > 0 ? `${n} night${n > 1 ? "s" : ""}` : "";
    }
    updateNights();
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!ci.value || !co.value || new Date(co.value) <= new Date(ci.value)) {
        if (err) err.textContent = "Please choose a check-out date after your check-in date.";
        return;
      }
      if (err) err.textContent = "";
      window.open(bookingUrl(ci.value, co.value, ad?.value), "_blank", "noopener");
    });
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-book]");
    if (!a) return;
    e.preventDefault();
    const f = $("form[data-booking]");
    if (f) {
      const ci = $("[name=checkin]", f).value, co = $("[name=checkout]", f).value;
      window.open(bookingUrl(ci, co, $("[name=adults]", f)?.value), "_blank", "noopener");
    } else window.open(bookingUrl(), "_blank", "noopener");
  });
}

/* ---------- Hero slideshow ---------- */
function initHero() {
  const hero = $(".hero"); if (!hero) return;
  const slides = $$(".hero-slide", hero), dots = $(".hero-dots", hero);
  let i = 0, timer;
  dots.innerHTML = slides.map((_, n) => `<button aria-label="Slide ${n + 1}"><i></i></button>`).join("");
  const btns = $$("button", dots);
  const go = n => {
    slides[i].classList.remove("active"); btns[i].classList.remove("active");
    i = (n + slides.length) % slides.length;
    slides[i].classList.add("active");
    void btns[i].offsetWidth; btns[i].classList.add("active");
    clearTimeout(timer); timer = setTimeout(() => go(i + 1), 6000);
  };
  btns.forEach((b, n) => b.addEventListener("click", () => go(n)));
  slides[0].classList.add("active"); btns[0].classList.add("active");
  timer = setTimeout(() => go(1), 6000);
}

/* ---------- Generic carousels ---------- */
function initCarousels(scope = document) {
  $$(".carousel", scope).forEach(c => {
    if (c._init) return; c._init = true;
    const track = $(".track", c), n = track.children.length;
    let i = 0, x0 = null;
    c.insertAdjacentHTML("beforeend", `<button class="c-btn c-prev" aria-label="Previous photo">${I.left}</button><button class="c-btn c-next" aria-label="Next photo">${I.right}</button><div class="c-dots">${Array.from({ length: n }, (_, k) => `<button aria-label="Photo ${k + 1}"></button>`).join("")}</div><span class="c-count"></span>`);
    const dots = $$(".c-dots button", c), count = $(".c-count", c);
    const go = k => {
      i = (k + n) % n;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle("active", j === i));
      count.textContent = `${i + 1} / ${n}`;
      c.dispatchEvent(new CustomEvent("slide", { detail: i }));
    };
    c._go = go;
    $(".c-prev", c).onclick = () => go(i - 1);
    $(".c-next", c).onclick = () => go(i + 1);
    dots.forEach((d, j) => d.onclick = () => go(j));
    c.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
    c.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    go(0);
  });
}

/* ---------- Testimonials ---------- */
function initTestimonials() {
  const wrap = $(".testi-wrap"); if (!wrap) return;
  const T = H.testimonials;
  $(".testi-track", wrap).innerHTML = T.map(t => `
    <div class="testi">
      <div class="stars">${I.star.repeat(t.r)}</div>
      <blockquote>“${t.q}”</blockquote>
      <div class="who"><div class="av">${t.s[0]}</div><div><b>${t.n}</b><span>${t.s}</span></div></div>
    </div>`).join("");
  const nav = $(".testi-nav");
  nav.innerHTML = `<button class="arr" aria-label="Previous review">${I.left}</button><div class="testi-dots">${T.map((_, k) => `<button aria-label="Review ${k + 1}"></button>`).join("")}</div><button class="arr" aria-label="Next review">${I.right}</button>`;
  const dots = $$(".testi-dots button", nav), [prev, next] = $$(".arr", nav);
  let i = 0, timer;
  const go = k => { i = (k + T.length) % T.length; $(".testi-track", wrap).style.transform = `translateX(-${i * 100}%)`; dots.forEach((d, j) => d.classList.toggle("active", j === i)); clearTimeout(timer); timer = setTimeout(() => go(i + 1), 7000); };
  prev.onclick = () => go(i - 1); next.onclick = () => go(i + 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
  go(0);
}

/* ---------- Reveal on scroll & counters ---------- */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.dataset.count) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, [data-count]").forEach(el => io.observe(el));
}
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || "", dur = 1600, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3)); el.textContent = (end % 1 ? v.toFixed(1) : Math.round(v)) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- Parallax ---------- */
function initParallax() {
  const els = $$("[data-parallax]"); if (!els.length || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const run = () => els.forEach(el => { const r = el.parentElement.getBoundingClientRect(); const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; el.style.transform = `translateY(${p * -60}px)`; });
  addEventListener("scroll", () => requestAnimationFrame(run), { passive: true }); run();
}

/* ---------- FAQ & tabs ---------- */
function initFAQ() {
  const box = $("[data-faq]");
  if (box) box.innerHTML = H.faq.map((f, k) => `<div class="faq-item${k === 0 ? " open" : ""}"><button class="faq-q" aria-expanded="${k === 0}">${f.q}<span class="pm"></span></button><div class="faq-a"><div><p>${f.a}</p></div></div></div>`).join("");
  $$(".faq-q").forEach(q => q.addEventListener("click", () => {
    const it = q.parentElement, open = !it.classList.contains("open");
    $$(".faq-item", it.parentElement).forEach(x => { x.classList.remove("open"); $(".faq-q", x).setAttribute("aria-expanded", false); });
    if (open) { it.classList.add("open"); q.setAttribute("aria-expanded", true); }
  }));
}
function initTabs() {
  $$("[data-tabs]").forEach(t => {
    const btns = $$("button", t), panels = $$(`[data-panel="${t.dataset.tabs}"]`);
    const show = id => { btns.forEach(b => b.classList.toggle("active", b.dataset.tab === id)); panels.forEach(p => p.classList.toggle("active", p.id === id)); };
    btns.forEach(b => b.addEventListener("click", () => show(b.dataset.tab)));
    const hash = location.hash.slice(1);
    if (panels.some(p => p.id === hash)) show(hash);
    addEventListener("hashchange", () => { const h = location.hash.slice(1); if (panels.some(p => p.id === h)) show(h); });
  });
}

/* ---------- Room cards / showcase / detail ---------- */
const roomUrl = r => `${ROOT}rooms/${r.slug}.html`;
function roomCard(r, i) {
  return `<article class="room-card reveal d${i + 1}">
    <a class="media zoom" href="${roomUrl(r)}"><span class="tag">${r.tag}</span><img loading="lazy" src="${P(r.photos[0], 900, 680)}" alt="${r.name} at Hotel Golden Pagoda, M.G. Marg Gangtok"></a>
    <div class="body">
      <div class="meta"><span>${I.size}${r.size}</span><span>${I.user}${r.guests.split(" +")[0]}</span><span>${I.eye}${r.view.split(" /")[0]}</span></div>
      <h3><a href="${roomUrl(r)}">${r.name}</a></h3>
      <p>${r.short}</p>
      <div class="foot"><a class="link-arrow" href="${roomUrl(r)}">View Room ${I.arrow}</a><a class="btn btn-sm" href="#" data-book>Book</a></div>
    </div></article>`;
}
function renderRoomCards() {
  const el = $("[data-room-cards]"); if (!el) return;
  const skip = el.dataset.roomCards;
  el.innerHTML = H.rooms.filter(r => r.slug !== skip).map(roomCard).join("");
}
function renderRoomShowcase() {
  const el = $("[data-room-showcase]"); if (!el) return;
  el.innerHTML = H.rooms.map((r, i) => `
  <article class="room-show ${i % 2 ? "rev" : ""}" id="${r.slug}">
    <div class="carousel reveal"><div class="track">${r.photos.map((p, k) => `<img ${k ? 'loading="lazy"' : ""} src="${P(p, 1200, 900)}" alt="${r.name} photo ${k + 1}">`).join("")}</div></div>
    <div class="reveal d1">
      <span class="num">0${i + 1}</span>
      <span class="eyebrow">${r.tag}</span>
      <h2 style="font-size:clamp(2rem,3.4vw,2.9rem)">${r.name}</h2>
      <p class="lead" style="font-size:1.05rem">${r.short}</p>
      <div class="room-card" style="box-shadow:none;background:none"><div class="meta" style="margin:16px 0 0"><span>${I.size}${r.size}</span><span>${I.bed}${r.bed}</span><span>${I.user}${r.guests}</span><span>${I.eye}${r.view}</span></div></div>
      <ul class="ticks">${r.facilities.slice(0, 6).map(f => `<li>${I.check}${f}</li>`).join("")}</ul>
      <div class="actions"><a class="btn" href="#" data-book>Book This Room ${I.arrow}</a><a class="link-arrow" href="${roomUrl(r)}">Room Details ${I.arrow}</a></div>
    </div>
  </article>`).join("");
}
function renderRoomDetail() {
  const el = $("[data-room-detail]"); if (!el) return;
  const r = H.rooms.find(x => x.slug === el.dataset.roomDetail);
  $(".page-hero > img").src = P(r.photos[0], 2000);
  $(".page-hero > img").alt = r.name;
  $("[data-room-name]").textContent = r.name;
  $("[data-room-crumb]").textContent = r.name;
  $("[data-room-tag]").textContent = r.tag;
  el.innerHTML = `
  <div>
    <div class="carousel gallery-main"><div class="track">${r.photos.map((p, k) => `<img ${k ? 'loading="lazy"' : ""} src="${P(p, 1600, 1000)}" alt="${r.name} — high resolution photo ${k + 1}">`).join("")}</div></div>
    <div class="thumbs">${r.photos.map((p, k) => `<button aria-label="Show photo ${k + 1}"><img loading="lazy" src="${P(p, 240, 180)}" alt=""></button>`).join("")}</div>
    <div class="spec-row">
      <div class="spec">${I.size}<b>${r.size}</b><span>Room size</span></div>
      <div class="spec">${I.bed}<b>${r.bed}</b><span>Bedding</span></div>
      <div class="spec">${I.user}<b>${r.guests.split(" +")[0]}</b><span>Occupancy</span></div>
      <div class="spec">${I.eye}<b>${r.view.split(" /")[0]}</b><span>View</span></div>
    </div>
    <span class="eyebrow">About this room</span>
    <h2 style="font-size:clamp(1.9rem,3vw,2.6rem)">Designed for slow mornings & mountain nights</h2>
    <p class="lead" style="max-width:none">${r.long}</p>
    <h3 style="margin-top:40px">In-room amenities</h3>
    <ul class="amen-list">${r.amenities.map(a => `<li>${I[a === "phone" ? "phoneI" : a] || I.check}${H.amenityLabels[a]}</li>`).join("")}</ul>
    <h3>Facilities & services</h3>
    <ul class="ticks" style="list-style:none;padding:0;columns:2;margin:20px 0 40px">${r.facilities.map(f => `<li style="display:flex;gap:10px;align-items:center;margin-bottom:12px;break-inside:avoid">${I.check}${f}</li>`).join("")}</ul>
    <h3>Good to know</h3>
    <ul class="policy-list">
      <li><span>Check-in</span><b>From 12:00 noon</b></li>
      <li><span>Check-out</span><b>Until 11:00 am</b></li>
      <li><span>Maximum occupancy</span><b>${r.guests}</b></li>
      <li><span>Children</span><b>Welcome · extra bed on request</b></li>
      <li><span>Smoking</span><b>Non-smoking room</b></li>
    </ul>
  </div>
  <aside class="book-box">
    <span class="eyebrow">Reserve</span>
    <h3>${r.name}</h3>
    <p style="font-size:.9rem;color:var(--muted)">Best rates guaranteed when you book direct.</p>
    <form data-booking>
      <div class="b-field"><label for="rci">${I.cal}Check-in</label><input id="rci" type="date" name="checkin" required></div>
      <div class="b-field"><label for="rco">${I.cal}Check-out</label><input id="rco" type="date" name="checkout" required></div>
      <div class="b-field"><label for="rad">${I.user}Guests</label><select id="rad" name="adults"><option value="1">1 Adult</option><option value="2" selected>2 Adults</option><option value="3">3 Adults</option><option value="4">4 Adults</option></select></div>
      <p class="booking-error" style="text-align:left"></p>
      <button class="btn" type="submit">Check Availability ${I.arrow}</button>
      <p class="fine"><span class="nights"></span> · Secure booking via our reservation partner</p>
    </form>
    <hr style="border:0;border-top:1px solid var(--line);margin:22px 0">
    <p style="font-size:.9rem;margin:0">Prefer to talk? <a href="tel:${C.phoneHref}" style="color:var(--maroon)">${C.phone}</a></p>
  </aside>`;
  const car = $(".carousel", el); initCarousels(el);
  const th = $$(".thumbs button", el);
  th.forEach((b, k) => b.onclick = () => car._go(k));
  car.addEventListener("slide", e => th.forEach((b, k) => b.classList.toggle("active", k === e.detail)));
  car._go(0);
}

/* ---------- Explore: district cards / search & filter ---------- */
const distUrl = d => `${ROOT}explore/${d.slug}.html`;
const distOf = slug => H.districts.find(d => d.slug === slug);
function renderDistrictCards() {
  const el = $("[data-district-cards]"); if (!el) return;
  el.innerHTML = H.districts.map((d, i) => `
    <a class="dest ${i < 2 ? "wide" : ""} reveal d${(i % 3) + 1}" href="${distUrl(d)}">
      <img loading="lazy" src="${P(d.photo, 1000)}" alt="${d.name} district, ${d.region}">
      <span class="arrow">${I.arrow}</span>
      <div class="in"><small>${d.region}</small><h3>${d.name}</h3><p>${d.intro.split(". ")[0]}.</p></div>
    </a>`).join("");
}
function placeCard(p, q = "") {
  const d = distOf(p.d);
  const hl = s => q ? s.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>") : s;
  return `<article class="place">
    <div class="media"><div class="cats">${p.cats.slice(0, 2).map(c => `<span>${c}</span>`).join("")}</div><img loading="lazy" src="${P(p.photo, 800, 560)}" alt="${p.name}, ${d.name} district, Sikkim"></div>
    <div class="body">
      <a class="loc" href="${distUrl(d)}">${I.pin}${d.name} · ${d.region}</a>
      <h3>${hl(p.name)}</h3>
      <p>${hl(p.desc)}</p>
      <div class="facts"><span>${I.car}${p.dist}</span><span>${I.clock}${p.time}</span></div>
    </div></article>`;
}
function initExploreSearch() {
  const root = $("[data-explore-search]"); if (!root) return;
  const input = $("input", root), sel = $("select", root), chips = $(".chips", root), out = $("[data-results]"), meta = $("[data-result-meta]");
  sel.innerHTML = `<option value="">All 6 districts</option>` + H.districts.map(d => `<option value="${d.slug}">${d.name}</option>`).join("");
  const count = c => H.places.filter(p => p.cats.includes(c)).length;
  chips.innerHTML = `<button class="chip active" data-cat="">All <span class="n">${H.places.length}</span></button>` + H.categories.map(c => `<button class="chip" data-cat="${c}">${catIcon[c]}${c} <span class="n">${count(c)}</span></button>`).join("");
  let cat = "";
  const params = new URLSearchParams(location.search);
  if (params.get("cat")) cat = params.get("cat");
  if (params.get("q")) input.value = params.get("q");
  const run = () => {
    const q = input.value.trim().toLowerCase(), d = sel.value;
    $$(".chip", chips).forEach(b => b.classList.toggle("active", b.dataset.cat === cat));
    const res = H.places.filter(p => (!cat || p.cats.includes(cat)) && (!d || p.d === d) &&
      (!q || (p.name + " " + p.desc + " " + p.cats.join(" ") + " " + distOf(p.d).name).toLowerCase().includes(q)));
    meta.innerHTML = `<span>Showing <b style="color:var(--ink)">${res.length}</b> of ${H.places.length} places${cat ? ` in <b style="color:var(--maroon)">${cat}</b>` : ""}${d ? ` · ${distOf(d).name}` : ""}</span>${(q || cat || d) ? `<button class="chip" data-reset>Clear filters ✕</button>` : ""}`;
    const reset = $("[data-reset]", meta);
    if (reset) reset.onclick = () => { input.value = ""; sel.value = ""; cat = ""; run(); };
    out.innerHTML = res.length ? res.map(p => placeCard(p, input.value.trim())).join("") : `<div class="empty">${I.search}<h3>No places found</h3><p>Try a different keyword or clear the filters.</p></div>`;
  };
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; cat = b.dataset.cat; run(); });
  input.addEventListener("input", run); sel.addEventListener("change", run);
  run();
}
function renderFestivals() {
  const el = $("[data-festivals]"); if (!el) return;
  el.innerHTML = H.festivals.map((f, i) => `<div class="fest reveal d${(i % 4) + 1}"><span class="m">${f.m}</span><h4>${f.name}</h4><p>${f.desc}</p><span class="where">${I.pin}${f.where}</span></div>`).join("");
}
function initSubnav() {
  const nav = $(".subnav"); if (!nav) return;
  const links = $$("a", nav), secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); const act = $(".active", nav); act && nav.firstElementChild.scrollTo({ left: act.offsetLeft - 20, behavior: "smooth" }); }
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => io.observe(s));
}

/* ---------- District page ---------- */
function renderDistrict() {
  const el = $("[data-district]"); if (!el) return;
  const d = distOf(el.dataset.district);
  const places = H.places.filter(p => p.d === d.slug);
  $(".page-hero > img").src = P(d.photo, 2000);
  $(".page-hero > img").alt = `${d.name} district, Sikkim`;
  $$("[data-d-name]").forEach(x => x.textContent = d.name);
  $("[data-d-region]").textContent = d.region;
  $("[data-d-intro]").textContent = d.intro;
  $("[data-facts]").innerHTML = `<div><span>Headquarters</span><b>${d.hq}</b></div><div><span>From our hotel</span><b>${d.distance}</b></div><div><span>Altitude</span><b>${d.altitude}</b></div><div><span>Best for</span><b>${d.bestFor}</b></div>`;
  const cats = [...new Set(places.flatMap(p => p.cats))];
  const chips = $("[data-d-chips]");
  chips.innerHTML = `<button class="chip active" data-cat="">All places <span class="n">${places.length}</span></button>` + cats.map(c => `<button class="chip" data-cat="${c}">${catIcon[c]}${c}</button>`).join("");
  const list = $("[data-d-places]");
  const draw = cat => {
    const res = places.filter(p => !cat || p.cats.includes(cat));
    list.innerHTML = res.map((p, i) => `
      <article class="spot reveal in">
        <div class="media zoom"><img loading="lazy" src="${P(p.photo, 1200, 960)}" alt="${p.name}, ${d.name}, Sikkim"></div>
        <div>
          <span class="idx">${String(i + 1).padStart(2, "0")} / ${String(res.length).padStart(2, "0")}</span>
          <h2 style="font-size:clamp(2rem,3.4vw,2.8rem);margin-top:10px">${p.name}</h2>
          <div class="cat-row">${p.cats.map(c => `<span>${c}</span>`).join("")}</div>
          <p class="lead" style="font-size:1.05rem">${p.desc}</p>
          <dl><dt>Distance</dt><dd>${p.dist}</dd><dt>Ideal time</dt><dd>${p.time}</dd><dt>District</dt><dd>${d.name}, ${d.region}</dd></dl>
        </div>
      </article>`).join("");
  };
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", chips).forEach(x => x.classList.toggle("active", x === b)); draw(b.dataset.cat); });
  draw("");
  $("[data-d-switch]").innerHTML = H.districts.map(x => `<a href="${ROOT}explore/${x.slug}.html" class="${x.slug === d.slug ? "current" : ""}"><img loading="lazy" src="${P(x.photo, 400, 400)}" alt="">${x.name}</a>`).join("");
}

/* ---------- About: interactive location map ---------- */
function initLocMap() {
  const box = $("[data-locmap]"); if (!box) return;
  const spots = [
    { n: "Hotel Golden Pagoda", s: "Our home on M.G. Marg", km: "0", q: C.mapQuery },
    { n: "M.G. Marg Promenade", s: "Shopping · cafés · evening walks", km: "0 min", q: "MG Marg, Gangtok" },
    { n: "Lal Bazaar", s: "Local market & handicrafts", km: "5 min", q: "Lal Bazaar, Gangtok" },
    { n: "Ropeway (Deorali)", s: "Aerial views of Gangtok", km: "1.5 km", q: "Gangtok Ropeway Deorali" },
    { n: "Namgyal Institute of Tibetology", s: "Museum & library", km: "3 km", q: "Namgyal Institute of Tibetology" },
    { n: "Enchey Monastery", s: "200-year-old monastery", km: "3 km", q: "Enchey Monastery Gangtok" },
    { n: "Hanuman Tok", s: "Temple & viewpoint", km: "8 km", q: "Hanuman Tok Gangtok" },
    { n: "Tashi View Point", s: "Kangchenjunga sunrise", km: "8 km", q: "Tashi View Point Gangtok" },
    { n: "Rumtek Monastery", s: "Seat of the Karmapa", km: "24 km", q: "Rumtek Monastery" },
    { n: "Pakyong Airport", s: "Nearest airport", km: "32 km", q: "Pakyong Airport" },
    { n: "Bagdogra Airport", s: "Major airport", km: "124 km", q: "Bagdogra Airport" },
    { n: "NJP Railway Station", s: "Nearest railhead", km: "120 km", q: "New Jalpaiguri Railway Station" }
  ];
  const list = $(".map-list", box), frame = $("iframe", box);
  list.innerHTML = spots.map((s, k) => `<button class="place-btn ${k ? "" : "active"}" data-k="${k}"><span><b>${s.n}</b><small>${s.s}</small></span><span class="km">${s.km === "0" ? "★" : s.km}</span></button>`).join("");
  list.addEventListener("click", e => {
    const b = e.target.closest(".place-btn"); if (!b) return;
    $$(".place-btn", list).forEach(x => x.classList.toggle("active", x === b));
    const s = spots[b.dataset.k];
    frame.src = +b.dataset.k === 0
      ? `https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&z=16&output=embed`
      : `https://maps.google.com/maps?saddr=${encodeURIComponent(C.mapQuery)}&daddr=${encodeURIComponent(s.q + ", Sikkim")}&output=embed`;
  });
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const f = $("[data-contact-form]"); if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("[required]", f).forEach(inp => {
      const bad = inp.type === "checkbox" ? !inp.checked : !inp.value.trim() || (inp.type === "email" && !/^\S+@\S+\.\S+$/.test(inp.value));
      inp.closest(".field, .check")?.classList.toggle("err", bad); if (bad) ok = false;
    });
    if (!ok) { showToast("Please fill in the highlighted fields."); return; }
    const d = Object.fromEntries(new FormData(f));
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEnquiry: ${d.topic}\nDates: ${d.dates || "-"}\n\n${d.message}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Website enquiry — " + d.topic)}&body=${encodeURIComponent(body)}`;
    showToast("Thank you! Your email app has opened with your enquiry ready to send.");
    f.reset();
  });
}

/* ---------- Image fallback ---------- */
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.classList.add("broken"); }, true);

/* ---------- Boot ---------- */
$$("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", I[el.dataset.icon] || ""));
buildChrome();
renderRoomCards(); renderRoomShowcase(); renderRoomDetail();
renderDistrictCards(); renderFestivals(); renderDistrict();
initBookingForms(); initHero(); initCarousels(); initTestimonials();
initFAQ(); initTabs(); initExploreSearch(); initSubnav(); initLocMap(); initContactForm();
initReveal(); initParallax();
$$("[data-year]").forEach(x => x.textContent = new Date().getFullYear());
})();
