/* Kuya Eldin Travel & Tour — shared layout + page logic */

const I = {
  logo: 'K<b>E</b>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#02491F" stroke-width="2.5" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  msg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.99-.88c.17-.07.36-.09.53-.04.91.25 1.89.39 2.9.39 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.8 5.8 0 1 0 5 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5Z"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.6A2 2 0 0 0 13.7 6H8.3a2 2 0 0 0-1.6.8L4 10l-1.5.6A2 2 0 0 0 1 12.5V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  drone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="5" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="m7 7 3 3m7-3-3 3m-7 7 3-3m7 3-3-3"/><rect x="10" y="10" width="4" height="4" rx="1"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.2-6"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
};

I.up = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
I.left = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
I.star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 7 7 .6-5.3 4.7L18.3 22 12 18.2 5.7 22l1.6-7.7L2 9.6 9 9Z"/></svg>';

const peso = (n) => (n == null ? "Ask for rate" : "₱" + n.toLocaleString("en-PH"));
const bg = (url) => `background-image:url('${String(url || "").replace(/['"()\\]/g, encodeURIComponent)}')`;
const page = document.body.dataset.page;
const messenger = (text) => `https://m.me/${SITE.messengerPage}${text ? "?text=" + encodeURIComponent(text) : ""}`;

/* ---------- Header, footer, floating buttons ---------- */
function layout() {
  const links = [
    ["index.html", "Home", "home"],
    ["tours.html", "Packages", "tours"],
    ["destinations.html", "Destinations", "destinations"],
    ["gallery.html", "Gallery", "gallery"],
    ["videos.html", "Videos", "videos"],
    ["about.html", "About", "about"],
    ["contact.html", "Contact", "contact"],
  ];
  const logo = `<a href="index.html" class="brand brand-logo" aria-label="${SITE.name} home"><img src="assets/img/logo.png" alt="${SITE.name} logo" width="521" height="255"></a>`;
  const brandText = `<a href="index.html" class="brand" aria-label="${SITE.name} home">
      <span class="brand-mark">${I.logo}</span>
      <span class="brand-text"><strong>Kuya Eldin</strong><span>Travel &amp; Tour</span></span></a>`;

  document.getElementById("header").innerHTML = `
    <div class="nav-wrap"><nav class="nav" aria-label="Main">
      ${logo}
      <ul class="nav-links" id="navLinks">
        ${links.map(([h, t, k]) => `<li><a href="${h}" class="${k === page || (page === "tour" && k === "tours") ? "active" : ""}">${t}</a></li>`).join("")}
        <li class="m-only m-actions">
          <a href="book.html" class="m-book">Book a Tour</a>
          <a href="tel:${SITE.phoneLink}" class="m-call">Call ${SITE.phone}</a>
        </li>
      </ul>
      <div class="nav-cta">
        <a class="btn btn-orange" href="book.html">Book Now</a>
        <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </nav></div>`;

  document.getElementById("footer").innerHTML = `
    <footer class="site-footer">
      <div class="ph" style="${bg(IMG.heroPeak)}"></div>
      <div class="container">
        <div class="foot-grid">
          <div>${brandText}
            <p>Your Northern Mindanao adventure starts here. We plan the routes and drive the roads — you collect the memories.</p>
            <div class="foot-social">
              <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
              <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
              <a href="${SITE.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tt}</a>
            </div>
          </div>
          <div><h4>Explore</h4><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
          <div><h4>Top Packages</h4><ul>${TOURS.filter((t) => t.price).slice(0, 5).map((t) => `<li><a href="tour.html?id=${encodeURIComponent(t.id)}">${esc(t.name)}</a></li>`).join("")}</ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href="tel:${SITE.phoneLink}">${SITE.phone}</a></li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="${messenger()}" target="_blank" rel="noopener">Message us on Messenger</a></li>
            <li>${SITE.base}</li>
            <li>${SITE.domain}</li>
          </ul></div>
        </div>
        <div class="foot-bottom">
          <span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span>
          <span>Destination photos: Wikimedia Commons (CC BY-SA) · Powered by Stallion Graphics &amp; Web Designs</span>
        </div>
      </div>
    </footer>
    <div class="floats">
      <button class="float top" id="toTop" aria-label="Back to top">${I.up}</button>
      <a class="float call" href="tel:${SITE.phoneLink}" aria-label="Call us">${I.phone}</a>
      <a class="float msg" href="${messenger()}" target="_blank" rel="noopener" aria-label="Chat on Messenger">${I.msg}</a>
    </div>
    <div class="toast" id="toast" role="status"></div>`;

  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("navLinks");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };
  btn.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  const top = document.getElementById("toTop");
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 700), { passive: true });
}

/* ---------- Components ---------- */
const CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>';
const PINI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
function tourCard(t) {
  const days = Number(t.days) || 1;
  const nights = Math.max(days - 1, 0);
  const code = days === 1 ? "DAY TOUR" : `${days}D${nights}N`;
  const stops = (t.route || []).length || 1;
  return `<a class="pcard reveal" href="tour.html?id=${encodeURIComponent(t.id)}">
    <div class="pc-img">
      ${t.photos && t.photos.length >= 4
        ? `<div class="pc-collage">${t.photos.slice(0, 4).map((p, i) => `<div class="ph" style="${bg(p)}"><em>Day ${i + 1}</em></div>`).join("")}</div>`
        : `<div class="ph" style="${bg(t.img)}"></div>`}
      <span class="pc-code">${esc(code)}</span>
      ${t.badge ? `<span class="pc-badge">${esc(t.badge)}</span>` : ""}
    </div>
    <div class="pc-body">
      <h3>${esc(t.name)}</h3>
      <div class="pc-meta"><span>${CAL} ${days} ${days === 1 ? "day" : "days"}</span><span>${PINI} ${stops} ${stops === 1 ? "destination" : "destinations"}</span></div>
      <p class="pc-route">${esc((t.route || []).join(" · "))}</p>
      <div class="pc-foot">
        <div class="pc-price">${t.price ? `<small>From</small><strong>${peso(t.price)}</strong><span>/ pax</span>` : `<small>${esc(t.setup)}</small><strong class="ask">Ask for rates</strong>`}</div>
        <span class="pc-go" aria-hidden="true">${I.arrow}</span>
      </div>
    </div></a>`;
}

/* ---------- Booking (saved to the booking database) ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return ymd(d); };
const niceDate = (s) => (s ? new Date(s + "T00:00:00").toLocaleDateString("en-PH", { weekday: "short", month: "long", day: "numeric", year: "numeric" }) : "—");

async function createBooking(d) {
  const r = await fetch(`${SB.url}/rest/v1/rpc/create_booking`, {
    method: "POST",
    headers: { apikey: SB.key, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_tour_id: d.tour, p_travel_date: d.date, p_pax: Number(d.pax), p_tour_type: d.type,
      p_full_name: d.name, p_phone: d.phone, p_email: d.email || null, p_pickup: d.pickup || null, p_notes: d.notes || null,
    }),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error((j && j.message) || "We couldn't send your booking. Please try again, or message us on Messenger.");
  return Array.isArray(j) ? j[0] : j;
}

const PAY = [
  { name: "GCash", owner: "EL**N Y.", img: "assets/img/pay-gcash.png" },
  { name: "Tonik", owner: "ELDIN", img: "assets/img/pay-tonik.png" },
];
function payBlock(ref) {
  return `<div class="pay">
    <h4>Pay for your booking</h4>
    <ol class="pay-steps">
      <li>Scan a QR code with GCash, Maya or any bank app (InstaPay).</li>
      <li>Type your reference <b>${esc(ref || "")}</b> in the message or notes.</li>
      <li>Upload a screenshot of your receipt below. It goes straight to Kuya Eldin's email.</li>
    </ol>
    <div class="pay-qrs">${PAY.map((p) => `
      <a class="pay-qr" href="${p.img}" target="_blank" rel="noopener" download="Kuya-Eldin-${p.name}-QR.png">
        <img src="${p.img}" alt="${p.name} QR code for Kuya Eldin Travel and Tour (${p.owner})" loading="lazy">
        <span><strong>${p.name}</strong> · ${p.owner}</span>
        <small>Tap to open or save</small>
      </a>`).join("")}</div>
    <form class="rcpt" id="rcptForm" novalidate>
      <label class="rcpt-drop" for="rcptFile">
        <input type="file" id="rcptFile" accept="image/*" required>
        <strong>Upload your receipt</strong>
        <span id="rcptName">Tap to choose a screenshot from your phone</span>
      </label>
      <img class="rcpt-prev" id="rcptPrev" alt="" hidden>
      <p class="form-err" id="rcptErr" role="alert"></p>
      <button class="btn btn-green btn-block" type="submit" id="rcptBtn">${I.send} Send receipt</button>
    </form>
    <div class="rcpt-ok" id="rcptOk" hidden>
      <strong>Receipt sent. Salamat!</strong>
      <span>Kuya Eldin will check your payment and confirm your booking.</span>
    </div>
  </div>`;
}

let LAST_BOOKING = null;
const TRACKED = new Set();
function track(ev, params, onceKey) {
  try {
    if (onceKey) { if (TRACKED.has(onceKey)) return; TRACKED.add(onceKey); }
    if (typeof window.fbq === "function") window.fbq("track", ev, params || {});
  } catch (e) {}
}
async function shrinkImage(file, max = 1600) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
  } catch (e) { return null; }
}
document.addEventListener("change", (e) => {
  if (e.target.id !== "rcptFile") return;
  const f = e.target.files[0];
  document.getElementById("rcptName").textContent = f ? f.name : "Tap to choose a screenshot from your phone";
  const prev = document.getElementById("rcptPrev");
  if (f && f.type.startsWith("image/")) { prev.src = URL.createObjectURL(f); prev.hidden = false; } else { prev.hidden = true; }
});
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "rcptForm") return;
  e.preventDefault();
  const err = document.getElementById("rcptErr"), btn = document.getElementById("rcptBtn");
  const f = document.getElementById("rcptFile").files[0];
  err.textContent = "";
  if (!LAST_BOOKING) { err.textContent = "Please send your receipt on Messenger instead."; return; }
  if (!f) { err.textContent = "Please choose a screenshot of your receipt."; return; }
  btn.disabled = true; btn.textContent = "Sending…";
  try {
    const img = await shrinkImage(f);
    if (!img) throw new Error("We couldn't read that file. Please choose a photo or screenshot.");
    if (img.size > 8 * 1024 * 1024) throw new Error("That photo is too big. Please choose a smaller screenshot.");
    const safeRef = String(LAST_BOOKING.ref).replace(/[^A-Za-z0-9-]/g, "");
    const path = `r/${safeRef}-${Math.random().toString(36).slice(2, 10)}.jpg`;
    const up = await fetch(`${SB.url}/storage/v1/object/receipts/${path}`, { method: "POST", headers: { apikey: SB.key, "Content-Type": "image/jpeg", "x-upsert": "false" }, body: img });
    if (!up.ok) throw new Error("Upload failed. Please check your internet and try again.");
    const r = await fetch(`${SB.url}/rest/v1/rpc/submit_receipt`, { method: "POST", headers: { apikey: SB.key, "Content-Type": "application/json" }, body: JSON.stringify({ p_ref: LAST_BOOKING.ref, p_phone: LAST_BOOKING.phone, p_path: path }) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error((j && j.message) || "We couldn't send your receipt. Please send it on Messenger instead.");
    e.target.hidden = true;
    document.getElementById("rcptOk").hidden = false;
    track("Purchase", { content_name: LAST_BOOKING.tour, value: LAST_BOOKING.total, currency: "PHP" }, "purchase-" + LAST_BOOKING.ref);
  } catch (x) {
    err.textContent = x.message;
    btn.disabled = false; btn.innerHTML = `${I.send} Send receipt`;
  }
});

function successPanel(res, d) {
  LAST_BOOKING = { ref: res.ref, phone: d.phone, total: Number(res.est_total) || 0, tour: res.tour_name };
  track("Lead", { content_name: res.tour_name, value: Number(res.est_total) || 0, currency: "PHP" }, "lead-" + res.ref);
  const tour = TOURS.find((t) => t.id === d.tour);
  const msg = `Hi Kuya Eldin! I just booked on your website.\nReference: ${res.ref}\nTour: ${res.tour_name}\nDate: ${d.date}\nTravelers: ${d.pax} (${d.type})\nName: ${d.name}`;
  return `<div class="ok-panel">
    <span class="eyebrow">Booking request received</span>
    <h3>Salamat, ${esc(d.name.split(" ")[0])}!</h3>
    <p>Your reference number is</p>
    <div class="ok-ref">${esc(res.ref)}</div>
    <dl class="ok-list">
      <div><dt>Tour</dt><dd>${esc(res.tour_name)}</dd></div>
      <div><dt>Date</dt><dd>${esc(niceDate(d.date))}</dd></div>
      <div><dt>Travelers</dt><dd>${esc(d.pax)} · ${esc(d.type)}</dd></div>
      <div><dt>Estimated total</dt><dd>${res.est_total != null ? peso(Number(res.est_total)) : "Rate to be confirmed"}</dd></div>
    </dl>
    ${payBlock(res.ref)}
    <a class="btn btn-outline btn-block" href="${messenger(msg)}" target="_blank" rel="noopener">${I.msg} Questions? Message us on Messenger</a>
    ${tour ? `<a class="link-arrow" style="margin-top:16px" href="tour.html?id=${tour.id}">Review the itinerary ${I.arrow}</a>` : ""}
  </div>`;
}

function bookingForm(selectedId) {
  const opts = TOURS.map((t) => `<option value="${t.id}" ${t.id === selectedId ? "selected" : ""}>${esc(t.name)} — ${peso(t.price)}</option>`).join("");
  return `<form class="form" id="bookForm" novalidate>
    <div class="field"><label for="f-tour">Tour package</label><select id="f-tour" name="tour">${opts}</select></div>
    <div class="row2">
      <div class="field"><label for="f-date">Travel date</label><input id="f-date" type="date" name="date" min="${tomorrow()}" required></div>
      <div class="field"><label for="f-pax">Travelers</label><input id="f-pax" type="number" name="pax" min="1" max="60" value="2" required></div>
    </div>
    <div class="field"><label>Tour type</label>
      <div class="seg">
        <input type="radio" name="type" id="t-join" value="Joiner" checked><label for="t-join">Joiner</label>
        <input type="radio" name="type" id="t-exc" value="Exclusive"><label for="t-exc">Exclusive</label>
      </div></div>
    <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" required autocomplete="name" placeholder="Juan Dela Cruz"></div>
    <div class="field"><label for="f-phone">Mobile number</label><input id="f-phone" name="phone" required inputmode="tel" autocomplete="tel" placeholder="09XX XXX XXXX"></div>
    <div class="field"><label for="f-email">Email (optional)</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@email.com"></div>
    <div class="field"><label for="f-pickup">Pick-up point</label><select id="f-pickup" name="pickup">${PICKUPS.map((p) => `<option>${p}</option>`).join("")}</select></div>
    <div class="field"><label for="f-notes">Notes (optional)</label><textarea id="f-notes" name="notes" maxlength="1000" placeholder="Flight time, special requests…"></textarea></div>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="form-err" id="formErr" role="alert"></p>
    <button class="btn btn-orange btn-block" type="submit">${I.send} Send Booking Request</button>
  </form>`;
}

function validate(d) {
  if (!d.tour) return "Please choose a tour package.";
  if (!d.date || d.date < tomorrow()) return "Please choose a travel date from tomorrow onwards.";
  if (!(Number(d.pax) >= 1 && Number(d.pax) <= 60)) return "Number of travelers must be between 1 and 60.";
  if (!d.name || d.name.trim().length < 2) return "Please enter your full name.";
  if ((d.phone || "").replace(/\D/g, "").length < 10) return "Please enter a valid mobile number.";
  if (d.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return "Please enter a valid email address.";
  return "";
}

async function sendBooking(d, btn, errEl, done) {
  if (d.website) return; // bot trap
  const problem = validate(d);
  if (problem) { errEl.textContent = problem; return; }
  errEl.textContent = "";
  const label = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = "Sending…";
  try {
    const res = await createBooking(d);
    done(res);
  } catch (e) {
    errEl.textContent = e.message;
    btn.disabled = false; btn.innerHTML = label;
  }
}

function wireBooking() {
  const form = document.getElementById("bookForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    sendBooking(d, form.querySelector('button[type="submit"]'), form.querySelector("#formErr"), (res) => {
      form.outerHTML = successPanel(res, d);
    });
  });
}


/* ---------- Inquiry form (Contact page) ---------- */
const TOPICS = ["General question", "Custom or private tour", "Group or company trip", "Rates and availability", "Other"];
function inquiryForm(preTour) {
  return `<form class="form" id="inqForm" novalidate>
    <div class="field"><label for="q-name">Your name</label><input id="q-name" name="name" autocomplete="name" placeholder="Juan Dela Cruz" maxlength="100"></div>
    <div class="row2">
      <div class="field"><label for="q-phone">Mobile number</label><input id="q-phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="09XX XXX XXXX"></div>
      <div class="field"><label for="q-email">Email</label><input id="q-email" name="email" type="email" autocomplete="email" placeholder="you@email.com"></div>
    </div>
    <p class="hint">Give at least one so we can reply.</p>
    <div class="field"><label for="q-topic">What's this about?</label><select id="q-topic" name="topic">${TOPICS.map((t) => `<option>${t}</option>`).join("")}</select></div>
    <div class="field"><label for="q-tour">Tour you're interested in (optional)</label><select id="q-tour" name="tour"><option value="">Not sure yet</option>${TOURS.map((t) => `<option value="${esc(t.id)}" ${t.id === preTour ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
    <div class="row2">
      <div class="field"><label for="q-month">When are you travelling?</label><input id="q-month" name="month" maxlength="40" placeholder="e.g. March 2027"></div>
      <div class="field"><label for="q-pax">How many people?</label><input id="q-pax" name="pax" type="number" min="1" max="500" placeholder="e.g. 4"></div>
    </div>
    <div class="field"><label for="q-msg">Your message</label><textarea id="q-msg" name="message" maxlength="2000" rows="5" placeholder="Tell us what you have in mind…"></textarea></div>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="form-err" id="inqErr" role="alert"></p>
    <button class="btn btn-orange btn-block" type="submit">${I.send} Send Message</button>
  </form>`;
}

function wireInquiry() {
  const form = document.getElementById("inqForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (d.website) return;
    const err = form.querySelector("#inqErr"), btn = form.querySelector('button[type="submit"]');
    const phoneOk = (d.phone || "").replace(/\D/g, "").length >= 10, emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email || "");
    const problem = (d.name || "").trim().length < 2 ? "Please enter your name."
      : !d.phone && !d.email ? "Please give a mobile number or email so we can reply."
      : d.phone && !phoneOk ? "Please enter a valid mobile number."
      : d.email && !emailOk ? "Please enter a valid email address."
      : (d.message || "").trim().length < 5 ? "Please write a short message." : "";
    if (problem) { err.textContent = problem; return; }
    err.textContent = ""; btn.disabled = true; const label = btn.innerHTML; btn.innerHTML = "Sending…";
    try {
      const r = await fetch(`${SB.url}/rest/v1/rpc/create_inquiry`, {
        method: "POST", headers: { apikey: SB.key, "Content-Type": "application/json" },
        body: JSON.stringify({ p_full_name: d.name, p_phone: d.phone || null, p_email: d.email || null, p_topic: d.topic, p_message: d.message,
          p_tour_id: d.tour || null, p_travel_month: d.month || null, p_pax: d.pax ? Number(d.pax) : null }),
      });
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error((j && j.message) || "We couldn't send your message. Please try again, or message us on Messenger.");
      const ref = (Array.isArray(j) ? j[0] : j).ref;
      const msg = `Hi Kuya Eldin! I sent an inquiry on your website.\nReference: ${ref}\nName: ${d.name}`;
      form.outerHTML = `<div class="ok-panel">
        <span class="eyebrow">Message received</span>
        <h3>Salamat, ${esc(d.name.trim().split(" ")[0])}!</h3>
        <p>We'll get back to you ${d.phone ? "by text or call" : "by email"} as soon as we can. Your reference is</p>
        <div class="ok-ref">${esc(ref)}</div>
        <p class="ok-note">Need a faster answer? Send your reference on Messenger.</p>
        <a class="btn btn-orange btn-block" href="${messenger(msg)}" target="_blank" rel="noopener">${I.msg} Message us on Messenger</a>
        <a class="link-arrow" style="margin-top:16px" href="book.html">Ready to book? Reserve your slot ${I.arrow}</a>
      </div>`;
    } catch (e2) {
      err.textContent = e2.message; btn.disabled = false; btn.innerHTML = label;
    }
  });
}

/* Full booking page: 4 steps + live summary */
function bookPage() {
  const root = document.getElementById("booker");
  const pre = new URLSearchParams(location.search).get("tour");
  const S = { step: 1, tour: TOURS.find((t) => t.id === pre) ? pre : "", date: "", pax: 2, type: "Joiner", name: "", phone: "", email: "", pickup: PICKUPS[0], notes: "", agree: false };
  const steps = ["Tour", "Date & group", "Your details", "Review"];
  const T = () => TOURS.find((t) => t.id === S.tour);

  const summary = () => {
    const t = T();
    const total = t && t.price ? t.price * S.pax : null;
    document.getElementById("bkSummary").innerHTML = t ? `
      <div class="sum-img ph" style="${bg(t.img)}"></div>
      <div class="sum-body">
        <small>${t.duration}</small>
        <h3>${esc(t.name)}</h3>
        <dl class="sum-list">
          <div><dt>Date</dt><dd>${S.date ? esc(niceDate(S.date)) : "Not set"}</dd></div>
          <div><dt>Travelers</dt><dd>${S.pax} · ${S.type}</dd></div>
          <div><dt>Rate</dt><dd>${t.price ? peso(t.price) + " / pax" : "On request"}</dd></div>
        </dl>
        <div class="sum-total"><span>Estimated total</span><strong>${total ? peso(total) : "To be confirmed"}</strong></div>
        <p class="sum-note">${S.type === "Exclusive" ? "Exclusive group rates are confirmed by our team. " : ""}After you send your request, you can pay through GCash or Tonik.</p>
      </div>` : `<div class="sum-body"><small>Your trip</small><h3>Choose a tour to start</h3><p class="sum-note">Your dates, group size and estimated total will show here.</p></div>`;
  };

  const stepper = () => `<ol class="stepper">${steps.map((s, i) => `<li class="${i + 1 === S.step ? "on" : i + 1 < S.step ? "done" : ""}"><b>${i + 1}</b><span>${s}</span></li>`).join("")}</ol>`;

  const views = {
    1: () => `<h2 class="bk-h">Which tour would you like?</h2>
      <div class="tour-pick">${TOURS.map((t) => `
        <label class="tp ${S.tour === t.id ? "on" : ""}">
          <input type="radio" name="tour" value="${t.id}" ${S.tour === t.id ? "checked" : ""}>
          <span class="tp-img ph" style="${bg(t.img)}"></span>
          <span class="tp-txt"><strong>${esc(t.name)}</strong><small>${t.duration} · ${t.setup}</small></span>
          <span class="tp-price">${t.price ? peso(t.price) + "<small>/ pax</small>" : "<small>Rate on request</small>"}</span>
        </label>`).join("")}</div>`,
    2: () => {
      const t = T();
      const joinerOnly = t && t.setup === "Joiner";
      if (joinerOnly) S.type = "Joiner";
      return `<h2 class="bk-h">When are you travelling, and how many?</h2>
      <div class="form">
        <div class="field"><label for="b-date">Travel date</label><input id="b-date" type="date" min="${tomorrow()}" value="${S.date}"></div>
        <div class="field"><label>Number of travelers</label>
          <div class="pax"><button type="button" data-pax="-1" aria-label="Fewer travelers">−</button><output id="b-pax">${S.pax}</output><button type="button" data-pax="1" aria-label="More travelers">+</button></div></div>
        <div class="field"><label>Tour type</label>
          <div class="type-pick">
            <label class="tt ${S.type === "Joiner" ? "on" : ""}"><input type="radio" name="type" value="Joiner" ${S.type === "Joiner" ? "checked" : ""}><strong>Joiner</strong><small>Join other travelers on the same route — best for solo and couples.</small></label>
            <label class="tt ${S.type === "Exclusive" ? "on" : ""} ${joinerOnly ? "off" : ""}"><input type="radio" name="type" value="Exclusive" ${S.type === "Exclusive" ? "checked" : ""} ${joinerOnly ? "disabled" : ""}><strong>Exclusive</strong><small>${joinerOnly ? "Not available for this package." : "A private tour just for your group."}</small></label>
          </div></div>
      </div>`;
    },
    3: () => `<h2 class="bk-h">Who's booking?</h2>
      <div class="form">
        <div class="field"><label for="b-name">Full name</label><input id="b-name" autocomplete="name" value="${esc(S.name)}" placeholder="Juan Dela Cruz"></div>
        <div class="row2">
          <div class="field"><label for="b-phone">Mobile number</label><input id="b-phone" inputmode="tel" autocomplete="tel" value="${esc(S.phone)}" placeholder="09XX XXX XXXX"></div>
          <div class="field"><label for="b-email">Email (optional)</label><input id="b-email" type="email" autocomplete="email" value="${esc(S.email)}" placeholder="you@email.com"></div>
        </div>
        <div class="field"><label for="b-pickup">Pick-up point</label><select id="b-pickup">${PICKUPS.map((p) => `<option ${p === S.pickup ? "selected" : ""}>${p}</option>`).join("")}</select></div>
        <div class="field"><label for="b-notes">Notes (optional)</label><textarea id="b-notes" maxlength="1000" placeholder="Flight time, ages of kids, special requests…">${esc(S.notes)}</textarea></div>
        <input class="hp" id="b-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      </div>`,
    4: () => {
      const t = T();
      return `<h2 class="bk-h">Check your details</h2>
      <dl class="review">
        <div><dt>Tour</dt><dd>${esc(t.name)}</dd><button type="button" data-go="1">Edit</button></div>
        <div><dt>Date</dt><dd>${esc(niceDate(S.date))}</dd><button type="button" data-go="2">Edit</button></div>
        <div><dt>Group</dt><dd>${S.pax} traveler${S.pax > 1 ? "s" : ""} · ${S.type}</dd><button type="button" data-go="2">Edit</button></div>
        <div><dt>Name</dt><dd>${esc(S.name)}</dd><button type="button" data-go="3">Edit</button></div>
        <div><dt>Mobile</dt><dd>${esc(S.phone)}</dd><button type="button" data-go="3">Edit</button></div>
        ${S.email ? `<div><dt>Email</dt><dd>${esc(S.email)}</dd><button type="button" data-go="3">Edit</button></div>` : ""}
        <div><dt>Pick-up</dt><dd>${esc(S.pickup)}</dd><button type="button" data-go="3">Edit</button></div>
        ${S.notes ? `<div><dt>Notes</dt><dd>${esc(S.notes)}</dd><button type="button" data-go="3">Edit</button></div>` : ""}
      </dl>
      <label class="agree"><input type="checkbox" id="b-agree" ${S.agree ? "checked" : ""}> I understand entrance fees, rides and meals are not included, and that my booking is confirmed only after Kuya Eldin's team contacts me.</label>
      <p class="pay-hint">After you send this, you'll see the GCash and Tonik QR codes to pay.</p>`;
    },
  };

  const read = () => {
    const v = (id) => { const el = document.getElementById(id); return el ? el.value : undefined; };
    if (S.step === 2) { S.date = v("b-date") || ""; }
    if (S.step === 3) { S.name = v("b-name").trim(); S.phone = v("b-phone").trim(); S.email = v("b-email").trim(); S.pickup = v("b-pickup"); S.notes = v("b-notes").trim(); S.hp = v("b-hp"); }
    if (S.step === 4) { S.agree = document.getElementById("b-agree").checked; }
  };

  const check = () => {
    if (S.step === 1 && !S.tour) return "Please choose a tour package.";
    if (S.step === 2) {
      if (!S.date) return "Please choose your travel date.";
      if (S.date < tomorrow()) return "Please choose a date from tomorrow onwards.";
    }
    if (S.step === 3) {
      if (S.name.length < 2) return "Please enter your full name.";
      if (S.phone.replace(/\D/g, "").length < 10) return "Please enter a valid mobile number.";
      if (S.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S.email)) return "Please enter a valid email address.";
    }
    if (S.step === 4 && !S.agree) return "Please tick the box to confirm.";
    return "";
  };

  const render = () => {
    root.innerHTML = `${stepper()}
      <div class="bk-view">${views[S.step]()}</div>
      <p class="form-err" id="bkErr" role="alert"></p>
      <div class="bk-nav">
        ${S.step > 1 ? `<button type="button" class="btn btn-outline" id="bkBack">Back</button>` : "<span></span>"}
        <button type="button" class="btn ${S.step === 4 ? "btn-orange" : "btn-green"}" id="bkNext">${S.step === 4 ? `${I.send} Send Booking Request` : `Continue ${I.arrow}`}</button>
      </div>`;
    summary();
  };

  root.addEventListener("change", (e) => {
    if (e.target.name === "tour") { S.tour = e.target.value; render(); }
    if (e.target.name === "type") { S.type = e.target.value; render(); }
    if (e.target.id === "b-date") { S.date = e.target.value; summary(); }
  });
  root.addEventListener("click", (e) => {
    const p = e.target.closest("[data-pax]");
    if (p) { S.pax = Math.min(60, Math.max(1, S.pax + Number(p.dataset.pax))); document.getElementById("b-pax").textContent = S.pax; summary(); return; }
    const go = e.target.closest("[data-go]");
    if (go) { read(); S.step = Number(go.dataset.go); render(); return; }
    if (e.target.closest("#bkBack")) { read(); S.step--; render(); root.scrollIntoView({ behavior: "smooth" }); return; }
    const next = e.target.closest("#bkNext");
    if (!next) return;
    read();
    const err = check();
    if (err) { document.getElementById("bkErr").textContent = err; return; }
    if (S.step < 4) { S.step++; render(); root.scrollIntoView({ behavior: "smooth" }); return; }
    const d = { tour: S.tour, date: S.date, pax: S.pax, type: S.type, name: S.name, phone: S.phone, email: S.email, pickup: S.pickup, notes: S.notes, website: S.hp };
    sendBooking(d, next, document.getElementById("bkErr"), (res) => {
      root.innerHTML = successPanel(res, d);
      root.scrollIntoView({ behavior: "smooth" });
    });
  });
  render();
}

let toastTimer;
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 4200);
}

function reveal() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.1 });
  els.forEach((e) => io.observe(e));
}

function rail(id) {
  const r = document.getElementById(id);
  const step = () => (r.firstElementChild ? r.firstElementChild.offsetWidth + 22 : 300);
  document.querySelectorAll(`[data-rail="${id}"]`).forEach((b) =>
    b.addEventListener("click", () => r.scrollBy({ left: b.dataset.dir === "next" ? step() : -step(), behavior: "smooth" }))
  );
}

const DEST_KEYS = { dahilayan: ["Dahilayan", "Manolo Fortich"], impasugong: ["Impasug-ong"], valencia: ["Malaybalay–Valencia"], camiguin: ["Camiguin"], cdo: ["Cagayan de Oro"], iligan: ["Iligan–Marawi"] };
const toursFor = (d) => TOURS.filter((t) => t.route.some((r) => DEST_KEYS[d.id].includes(r)));

/* ---------- Pages ---------- */
const pages = {
  home() {
    document.getElementById("rail").innerHTML = TOURS.map(tourCard).join("");
    rail("rail");
    document.getElementById("destCards").innerHTML = DESTINATIONS.map((x, i) => `
      <a href="destinations.html#${x.id}" class="dcard reveal ${[0, 3, 4].includes(i) ? "wide" : ""}">
        <div class="ph" style="${bg(x.img)}"></div>
        <div><small>${x.area}</small><h3>${x.name}</h3><span class="mini">Explore ${I.arrow}</span></div>
      </a>`).join("");
  },

  tours() {
    const grid = document.getElementById("tourGrid");
    const groups = { all: () => true, short: (t) => t.days <= 2, mid: (t) => t.days === 3, long: (t) => t.days >= 4 };
    const render = (k) => { grid.innerHTML = TOURS.filter(groups[k]).map(tourCard).join(""); reveal(); };
    document.querySelectorAll(".filters button").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll(".filters button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        render(b.dataset.f);
      })
    );
    render("all");
  },

  tour() {
    const id = new URLSearchParams(location.search).get("id");
    const t = TOURS.find((x) => x.id === id) || TOURS[4];
    document.title = `${t.name} | ${SITE.name}`;
    track("ViewContent", { content_name: t.name, content_ids: [t.id], content_type: "product", value: Number(t.price) || 0, currency: "PHP" });
    document.querySelector('meta[name="description"]').setAttribute("content", `${t.name} — ${t.tagline} ${t.price ? peso(t.price) + " " + t.priceNote + "." : ""}`);

    document.getElementById("detailHero").innerHTML = `
      <div class="ph" style="${bg(t.img)}"></div>
      <div class="container">
        <span class="pill">${I.map} ${t.route.length} stops · Northern Mindanao</span>
        <h1>${esc(t.name)}</h1>
        <p>${esc(t.tagline)}</p>
        <div class="meta-row">
          <span>${I.clock} ${esc(t.duration)}</span>
          <span>${I.users} ${esc(t.setup)}</span>
          <span>${I.plane} CDO / Airport pick-up</span>
          ${t.badge ? `<span>${I.star} ${esc(t.badge)}</span>` : ""}
        </div>
        <div class="crumbs"><a href="index.html">Home</a> / <a href="tours.html">Packages</a> / ${esc(t.name)}</div>
      </div>`;

    const days = t.itinerary.map((d, i) => `
      <div class="day reveal">
        <div class="day-num"><div><small>DAY</small>${i + 1}</div></div>
        <details class="day-card" ${i === 0 ? "open" : ""}>
          <summary><div><h3>${esc(d.title)}</h3><small>${(d.spots || []).length} stops</small></div><span class="chev">${I.chev}</span></summary>
          ${t.photos && t.photos[i] ? `<div class="day-photo" style="${bg(t.photos[i])}"></div>` : ""}
          <div class="spots">${(d.spots || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div>
          ${d.stay ? `<div class="stay">${I.bed} Overnight: ${esc(d.stay)}</div>` : ""}
        </details>
      </div>`).join("");

    document.getElementById("detailMain").innerHTML = `
      <span class="eyebrow">Your route</span>
      <div class="route-row">${t.route.map((r) => `<span>${esc(r)}</span>`).join("<i>→</i>")}</div>
      <span class="eyebrow">Day-by-day itinerary</span>
      <h2 class="title" style="margin-top:10px">Your ${esc(t.duration.toLowerCase())} <em>adventure.</em></h2>
      <div class="timeline">${days}</div>
      <div class="incl-grid">
        <div class="incl yes reveal"><h3>What's included</h3><ul>${t.inclusions.map((x) => `<li>${I.check}${esc(x)}</li>`).join("")}</ul></div>
        <div class="incl no reveal"><h3>Not included</h3><ul>${t.exclusions.map((x) => `<li>${I.x}${esc(x)}</li>`).join("")}</ul></div>
      </div>`;

    document.getElementById("bookCard").innerHTML = `
      <div class="book-top">
        <small>${t.price ? "Package rate from" : "Package rate"}</small>
        <strong>${t.price ? peso(t.price) : "On request"}</strong>
        <span>${esc(t.priceNote)}</span>
      </div>
      ${bookingForm(t.id)}
      <p class="note">No payment needed to inquire — we confirm your slot on Messenger.</p>`;

    document.getElementById("related").innerHTML = TOURS.filter((x) => x.id !== t.id).slice(0, 3).map(tourCard).join("");
  },

  destinations() {
    document.getElementById("jump").innerHTML = DESTINATIONS.map((d) => `<a href="#${d.id}">${d.name}</a>`).join("");
    document.getElementById("destList").innerHTML = DESTINATIONS.map((d, i) => `
      <div class="dest-feature reveal" id="${d.id}">
        <div class="dest-img ph" style="${bg(d.img)}"><span class="num">0${i + 1} · ${d.area}</span></div>
        <div>
          <span class="eyebrow">${d.area}</span>
          <h2 class="title">${d.name}</h2>
          <p class="lead">${d.blurb}</p>
          <ul class="spot-list">${d.spots.map((s) => `<li>${s}</li>`).join("")}</ul>
          <a class="btn btn-green" href="tours.html">${toursFor(d).length} packages visit here ${I.arrow}</a>
        </div>
      </div>`).join("");
  },

  gallery() {
    const wrap = document.getElementById("masonry");
    wrap.innerHTML = GALLERY.map((g, i) => `
      <figure class="reveal${g.wide ? " wide" : ""}" data-i="${i}"><img src="${esc(g.img)}" alt="${esc(g.cap)}" loading="lazy" decoding="async"><figcaption>${esc(g.cap)}</figcaption></figure>`).join("");
    const lb = document.getElementById("lightbox");
    const img = lb.querySelector("img"), cap = lb.querySelector("p");
    let cur = 0;
    const show = (i) => { cur = (i + GALLERY.length) % GALLERY.length; img.src = GALLERY[cur].img; img.alt = GALLERY[cur].cap; cap.textContent = GALLERY[cur].cap; lb.classList.add("open"); };
    wrap.addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) show(+f.dataset.i); });
    lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
    lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
    lb.querySelector(".lb-next").onclick = () => show(cur + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowRight") show(cur + 1);
      if (e.key === "ArrowLeft") show(cur - 1);
    });
  },

  videos() {
    document.getElementById("vGrid").innerHTML = VIDEOS.map((v, i) => `
      <article class="vc reveal">
        <div class="vc-media" data-i="${i}">
          <video src="${esc(v.src)}" poster="${esc(v.poster || "")}" preload="none" playsinline loop></video>
          <button class="vc-play" aria-label="Play ${esc(v.title)}">${ICON_PLAY}</button>
        </div>
        <div class="vc-meta"><small>${esc(v.label)}</small><strong>${esc(v.title)}</strong><span>${esc(v.place)}</span></div>
      </article>`).join("");
    const boxes = [...document.querySelectorAll(".vc-media")];
    const setIcon = (box) => {
      const v = box.querySelector("video"), b = box.querySelector(".vc-play");
      b.innerHTML = v.paused ? ICON_PLAY : ICON_PAUSE;
      box.classList.toggle("playing", !v.paused);
    };
    boxes.forEach((box) => {
      const v = box.querySelector("video");
      box.addEventListener("click", () => {
        if (v.paused) {
          boxes.forEach((o) => { const ov = o.querySelector("video"); if (ov !== v && !ov.paused) ov.pause(); });
          v.muted = false;
          v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
        } else v.pause();
      });
      ["play", "pause"].forEach((ev) => v.addEventListener(ev, () => setIcon(box)));
    });
  },

  book() { bookPage(); },

  about() {},

  contact() {
    document.getElementById("formSlot").innerHTML = bookingForm(new URLSearchParams(location.search).get("tour") || "");
    document.getElementById("msgLink").href = messenger();
  },
};


/* ---------- Drone video ---------- */
const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5Z"/></svg>';
const ICON_MUTED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4Z"/><path d="m23 9-6 6M17 9l6 6"/></svg>';
const ICON_SOUND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
function reels() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".reel").forEach((box) => {
    const v = box.querySelector("video"), play = box.querySelector(".js-play"), snd = box.querySelector(".js-sound");
    if (!v) return;
    let userPaused = reduce;
    const sync = () => {
      play.innerHTML = v.paused ? ICON_PLAY : ICON_PAUSE;
      play.setAttribute("aria-label", v.paused ? "Play video" : "Pause video");
      snd.innerHTML = v.muted ? ICON_MUTED : ICON_SOUND;
      snd.setAttribute("aria-label", v.muted ? "Turn sound on" : "Turn sound off");
    };
    play.addEventListener("click", () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } });
    snd.addEventListener("click", () => {
      v.muted = !v.muted;
      if (!v.muted) document.querySelectorAll(".reel video").forEach((o) => { if (o !== v) o.muted = true; });
      if (v.paused) { userPaused = false; v.play().catch(() => {}); }
      document.querySelectorAll(".reel").forEach((b) => b.dispatchEvent(new Event("sync")));
    });
    box.addEventListener("sync", sync);
    ["play", "pause", "volumechange"].forEach((e) => v.addEventListener(e, sync));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => {
        if (en.isIntersecting && !userPaused) v.play().catch(() => {});
        else if (!en.isIntersecting) v.pause();
      }, { threshold: 0.35 }).observe(box);
    }
    sync();
  });
}

/* ---------- Content from the admin panel (falls back to the built-in copy if offline) ---------- */
async function loadContent() {
  const get = (path) => fetch(`${SB.url}/rest/v1/${path}`, { headers: { apikey: SB.key } }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  const timeout = new Promise((_, no) => setTimeout(() => no("timeout"), 3500));
  try {
    const [tours, gallery, videos] = await Promise.race([
      Promise.all([
        get("tours?select=*&active=eq.true&order=sort.asc"),
        get("gallery?select=*&order=sort.asc"),
        get("videos?select=*&order=sort.asc"),
      ]),
      timeout,
    ]);
    const localT = Object.fromEntries(TOURS.map((x) => [x.id, x]));
    const pickImg = (t) => {
      const loc = localT[t.id];
      if (loc && /upload\.wikimedia\.org/.test(t.img || "") && /^assets\//.test(loc.img || "")) return loc.img;
      return t.img || (loc && loc.img) || IMG.hero;
    };
    if (tours.length) TOURS.splice(0, TOURS.length, ...tours.map((t) => ({
      photos: (localT[t.id] && localT[t.id].photos) || undefined,
      id: t.id, name: t.name, duration: t.duration || `${t.days} Days`, days: t.days,
      price: t.price == null ? null : Number(t.price), priceNote: t.price_note, setup: t.setup,
      route: t.route || [], img: pickImg(t), tagline: t.tagline || "", badge: t.badge || undefined,
      itinerary: t.itinerary || [], inclusions: t.inclusions || [], exclusions: t.exclusions || [],
    })));
    GALLERY.splice(0, GALLERY.length, ...gallery.map((g) => ({ img: g.img, cap: g.caption, wide: g.wide })));
    VIDEOS.splice(0, VIDEOS.length, ...videos.map((v) => ({ src: v.src, poster: v.poster, label: v.label, title: v.title, place: v.place })));
  } catch (e) {
    /* keep the built-in content */
  }
}

/* ---------- Boot ---------- */
(async () => {
  await loadContent();
  layout();
  (pages[page] || (() => {}))();
  document.querySelectorAll("[data-bg]").forEach((el) => (el.style.backgroundImage = `url('${IMG[el.dataset.bg]}')`));
  wireBooking();
  wireInquiry();
  reels();
  reveal();
})();
