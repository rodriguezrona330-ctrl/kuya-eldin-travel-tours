/* Kuya Eldin — bookings admin (Supabase auth + RLS: only emails on the admin list can read bookings) */
{
  const sb = window.supabase.createClient(SB.url, SB.key, { auth: { persistSession: true, autoRefreshToken: true } });
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const peso = (n) => (n == null || n === "" ? "—" : "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 0 }));
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const fmtDate = (s, opt = { month: "short", day: "numeric", year: "numeric" }) => new Date(s + "T00:00:00").toLocaleDateString("en-PH", opt);
  const fmtWhen = (iso) => new Date(iso).toLocaleString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const daysTo = (s) => Math.round((new Date(s + "T00:00:00") - new Date(today() + "T00:00:00")) / 864e5);
  const STATUSES = ["pending", "confirmed", "completed", "cancelled"];

  let rows = [];
  let F = { status: "all", when: "upcoming", tour: "", q: "" };
  let mode = "signin";
  let timer = null;
  let recovery = false;

  const toast = (t) => { const el = $("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 3200); };
  const show = (v) => ["loginView", "deniedView", "appView"].forEach((k) => ($(k).hidden = k !== v));

  /* ---------- Auth ---------- */
  function setMode(m) {
    mode = m;
    $("authErr").textContent = ""; $("authOk").textContent = "";
    const pass = $("a-pass").closest(".field");
    pass.hidden = m === "reset";
    $("a-pass").autocomplete = m === "signup" ? "new-password" : "current-password";
    $("authTitle").textContent = { signin: "Bookings admin", signup: "Create admin account", reset: "Reset password" }[m];
    $("authSub").textContent = { signin: "Sign in to manage tour bookings.", signup: "Use the email your web team added to the admin list. Choose a password with at least 8 characters.", reset: "We'll email you a link to set a new password." }[m];
    $("authBtn").textContent = { signin: "Sign in", signup: "Create account", reset: "Send reset link" }[m];
    $("toSignup").textContent = m === "signin" ? "First time? Create your admin account" : "Back to sign in";
    $("toReset").hidden = m !== "signin";
  }
  $("toSignup").onclick = () => setMode(mode === "signin" ? "signup" : "signin");
  $("toReset").onclick = () => setMode("reset");

  $("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (recovery) return saveNewPassword();
    const email = $("a-email").value.trim().toLowerCase(), password = $("a-pass").value;
    $("authErr").textContent = ""; $("authOk").textContent = "";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return ($("authErr").textContent = "Please enter a valid email.");
    if (mode !== "reset" && password.length < 8) return ($("authErr").textContent = "Password must be at least 8 characters.");
    const btn = $("authBtn"); btn.disabled = true;
    try {
      if (mode === "signin") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.href.split("#")[0] } });
        if (error) throw error;
        if (!data.session) $("authOk").textContent = "Check your email and tap the confirmation link, then come back here to sign in.";
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.href.split("#")[0] });
        if (error) throw error;
        $("authOk").textContent = "If that email has an account, a reset link is on its way.";
      }
    } catch (err) {
      $("authErr").textContent = /Invalid login/i.test(err.message) ? "Wrong email or password." : err.message;
    } finally { btn.disabled = false; }
  });

  document.querySelectorAll("[data-signout]").forEach((b) => (b.onclick = () => sb.auth.signOut()));

  async function route(session) {
    clearInterval(timer);
    if (!session) { show("loginView"); return; }
    const { data: ok, error } = await sb.rpc("is_admin");
    if (error || !ok) { $("deniedEmail").textContent = session.user.email; show("deniedView"); return; }
    $("userEmail").textContent = session.user.email;
    show("appView");
    window.dispatchEvent(new CustomEvent("ke:ready"));
    await load();
    timer = setInterval(load, 60000);
  }

  sb.auth.onAuthStateChange(async (evt, session) => {
    if (evt === "PASSWORD_RECOVERY") {
      showNewPassword();
      return;
    }
    if (recovery) return;
    if (["SIGNED_IN", "SIGNED_OUT", "INITIAL_SESSION"].includes(evt)) route(session);
  });

  function showNewPassword() {
    show("loginView");
    $("authTitle").textContent = "Set a new password";
    $("authSub").textContent = "Enter your new password (at least 8 characters).";
    $("a-email").closest(".field").hidden = true;
    $("a-pass").closest(".field").hidden = false;
    $("a-pass").autocomplete = "new-password";
    $("authBtn").textContent = "Save password";
    document.querySelector(".ad-switch").hidden = true;
    recovery = true;
  }
  async function saveNewPassword() {
    const password = $("a-pass").value;
    if (password.length < 8) return ($("authErr").textContent = "Password must be at least 8 characters.");
    const { error } = await sb.auth.updateUser({ password });
    if (error) return ($("authErr").textContent = error.message);
    location.replace(location.pathname);
  }

  /* ---------- Data ---------- */
  async function load() {
    const { data, error } = await sb.from("bookings").select("*").order("travel_date", { ascending: true }).order("created_at", { ascending: false }).limit(2000);
    if (error) { toast("Couldn't load bookings: " + error.message); return; }
    rows = data || [];
    $("lastSync").textContent = `${rows.length} booking${rows.length === 1 ? "" : "s"} · updated ${new Date().toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}`;
    const tourOpts = [...new Map(rows.map((r) => [r.tour_id, r.tour_name])).entries()];
    const cur = $("tourSel").value;
    $("tourSel").innerHTML = `<option value="">All packages</option>` + tourOpts.map(([id, n]) => `<option value="${esc(id)}" ${id === cur ? "selected" : ""}>${esc(n)}</option>`).join("");
    renderStats(); renderTabs(); renderRows();
    const open = $("drawer").dataset.id;
    if (open && $("drawer").dataset.kind === "booking" && $("drawer").classList.contains("open")) openDrawer(open, true);
  }

  function renderStats() {
    const t = today();
    const up = rows.filter((r) => r.travel_date >= t);
    const pending = rows.filter((r) => r.status === "pending").length;
    const conf = up.filter((r) => r.status === "confirmed");
    const pax = conf.reduce((s, r) => s + r.pax, 0);
    const value = conf.reduce((s, r) => s + Number(r.est_total || 0), 0);
    const week = rows.filter((r) => new Date(r.created_at) > new Date(Date.now() - 7 * 864e5)).length;
    const badge = $("navPending"); badge.textContent = pending; badge.hidden = !pending;
    $("stats").innerHTML = `
      <div class="ad-stat hot"><small>Needs reply</small><strong>${pending}</strong><span>pending requests</span></div>
      <div class="ad-stat"><small>Confirmed trips</small><strong>${conf.length}</strong><span>${pax} traveler${pax === 1 ? "" : "s"} coming up</span></div>
      <div class="ad-stat"><small>Confirmed value</small><strong>${peso(value)}</strong><span>upcoming, estimated</span></div>
      <div class="ad-stat"><small>New this week</small><strong>${week}</strong><span>booking requests</span></div>`;
  }

  function filtered(ignoreStatus) {
    const t = today(), q = F.q.toLowerCase().replace(/\s+/g, "");
    return rows.filter((r) => {
      if (!ignoreStatus && F.status !== "all" && r.status !== F.status) return false;
      if (F.when === "upcoming" && r.travel_date < t) return false;
      if (F.when === "past" && r.travel_date >= t) return false;
      if (F.tour && r.tour_id !== F.tour) return false;
      if (q) {
        const hay = (r.ref + r.full_name + r.phone + (r.email || "")).toLowerCase().replace(/\s+/g, "");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTabs() {
    const base = filtered(true);
    const count = (s) => (s === "all" ? base.length : base.filter((r) => r.status === s).length);
    $("tabs").innerHTML = ["all", ...STATUSES].map((s) => `<button type="button" role="tab" data-s="${s}" class="${F.status === s ? "on" : ""}" aria-selected="${F.status === s}">${s === "all" ? "All" : s[0].toUpperCase() + s.slice(1)}<b>${count(s)}</b></button>`).join("");
  }

  function renderRows() {
    const list = filtered(false);
    if (F.when === "past") list.reverse();
    const fresh = (r) => r.status === "pending" && Date.now() - new Date(r.created_at) < 48 * 36e5;
    $("rows").innerHTML = list.map((r) => {
      const d = daysTo(r.travel_date);
      const rel = d === 0 ? "Today" : d === 1 ? "Tomorrow" : d > 1 ? `in ${d} days` : `${-d} days ago`;
      return `<tr data-id="${r.id}" tabindex="0">
        <td data-c="ref"><span class="ad-ref">${esc(r.ref)}</span>${fresh(r) ? '<span class="ad-new">NEW</span>' : ""}${r.receipt_url ? '<span class="ad-rcpt">RECEIPT</span>' : ""}</td>
        <td data-c="guest" class="ad-guest"><strong>${esc(r.full_name)}</strong><span>${esc(r.phone)}</span></td>
        <td data-c="tour">${esc(r.tour_name)}</td>
        <td data-c="date" class="ad-date">${fmtDate(r.travel_date)}<span>${rel}</span></td>
        <td data-c="pax" class="num">${r.pax}</td>
        <td data-c="type">${esc(r.tour_type)}</td>
        <td data-c="total" class="num">${r.est_total != null ? peso(r.est_total) : "On request"}</td>
        <td data-c="status"><span class="pill-s ${r.status}">${r.status}</span></td>
      </tr>`;
    }).join("");
    const empty = $("empty");
    empty.hidden = list.length > 0;
    if (!list.length) empty.innerHTML = rows.length
      ? "<strong>No bookings match these filters.</strong>Try “All dates” or clear the search."
      : "<strong>No bookings yet.</strong>New requests from the website will appear here automatically.";
  }

  /* ---------- Drawer ---------- */
  function confirmMsg(r) {
    return `Hi ${r.full_name.split(" ")[0]}! This is Kuya Eldin Travel & Tour. Your booking ${r.ref} is confirmed:\n\n` +
      `Tour: ${r.tour_name}\nDate: ${fmtDate(r.travel_date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}\n` +
      `Travelers: ${r.pax} (${r.tour_type})\nPick-up: ${r.pickup || "To be arranged"}\n` +
      (r.est_total != null ? `Estimated total: ${peso(r.est_total)}\n` : "") +
      `\nSalamat po!`;
  }

  const safeRcpt = (u) => typeof u === "string" && u.startsWith("https://yxmfslbpfnzgbtbqwmiw.supabase.co/storage/v1/object/public/receipts/");

  function openDrawer(id, keepScroll) {
    const r = rows.find((x) => x.id === id);
    if (!r) return closeDrawer();
    const dr = $("drawer");
    dr.dataset.id = id; dr.dataset.kind = "booking";
    const tel = r.phone.replace(/[^\d+]/g, "");
    $("drawerBody").innerHTML = `
      <div class="d-top">
        <div><h2 id="dTitle">${esc(r.ref)}</h2><small>Received ${fmtWhen(r.created_at)}</small></div>
        <button class="d-close" type="button" aria-label="Close" data-close>&times;</button>
      </div>
      <span class="pill-s ${r.status}">${r.status}</span>
      <div class="d-sec" style="margin-top:16px">
        <h3>Trip</h3>
        <dl class="d-list">
          <div><dt>Tour</dt><dd>${esc(r.tour_name)}</dd></div>
          <div><dt>Date</dt><dd>${fmtDate(r.travel_date, { weekday: "short", month: "long", day: "numeric", year: "numeric" })}</dd></div>
          <div><dt>Travelers</dt><dd>${r.pax} · ${esc(r.tour_type)}</dd></div>
          <div><dt>Pick-up</dt><dd>${esc(r.pickup || "—")}</dd></div>
          <div><dt>Rate</dt><dd>${r.unit_price != null ? peso(r.unit_price) + " / pax" : "On request"}</dd></div>
          <div><dt>Estimated total</dt><dd>${r.est_total != null ? peso(r.est_total) : "On request"}</dd></div>
        </dl>
        ${r.notes ? `<p style="margin-top:10px;font-size:.9rem;background:var(--cream-2);padding:12px 14px;border-radius:12px">“${esc(r.notes)}”</p>` : ""}
      </div>
      <div class="d-sec">
        <h3>Payment</h3>
        ${safeRcpt(r.receipt_url)
          ? `<p class="d-rcpt-when">Receipt sent ${fmtWhen(r.receipt_at)}</p>
             <a class="d-rcpt" href="${esc(r.receipt_url)}" target="_blank" rel="noopener"><img src="${esc(r.receipt_url)}" alt="Payment receipt for ${esc(r.ref)}" loading="lazy"><span>Open full receipt</span></a>
             <p class="d-rcpt-tip">Check the amount in your GCash or Tonik app before confirming.</p>`
          : `<p class="d-rcpt-none">No receipt uploaded yet.</p>`}
      </div>
      <div class="d-sec">
        <h3>Guest</h3>
        <dl class="d-list">
          <div><dt>Name</dt><dd>${esc(r.full_name)}</dd></div>
          <div><dt>Mobile</dt><dd>${esc(r.phone)}</dd></div>
          ${r.email ? `<div><dt>Email</dt><dd>${esc(r.email)}</dd></div>` : ""}
        </dl>
        <div class="d-contact">
          <a href="tel:${esc(tel)}">Call</a>
          <a href="sms:${esc(tel)}">Text</a>
          ${r.email ? `<a href="mailto:${esc(r.email)}?subject=${encodeURIComponent("Your Kuya Eldin booking " + r.ref)}">Email</a>` : ""}
          <button type="button" data-copy>Copy confirmation message</button>
        </div>
      </div>
      <div class="d-sec">
        <h3>Status</h3>
        <div class="d-status">${STATUSES.map((s) => `<button type="button" data-status="${s}" class="${r.status === s ? "on" : ""}">${s}</button>`).join("")}</div>
      </div>
      <div class="d-sec d-notes">
        <h3>Private notes</h3>
        <textarea id="dNotes" maxlength="2000" placeholder="Payment received, van assigned, special requests…">${esc(r.admin_notes || "")}</textarea>
        <button type="button" class="btn btn-green ad-sm" data-savenotes>Save notes</button>
      </div>
      <div class="d-sec">
        <button type="button" class="d-danger" data-del>Delete this booking</button>
        <div id="dDel"></div>
      </div>`;
    if (!keepScroll) dr.scrollTop = 0;
    $("scrim").hidden = false;
    dr.classList.add("open"); dr.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    const dr = $("drawer");
    dr.classList.remove("open"); dr.setAttribute("aria-hidden", "true");
    $("scrim").hidden = true; delete dr.dataset.id;
  }

  async function update(id, patch, msg) {
    const { error } = await sb.from("bookings").update(patch).eq("id", id);
    if (error) return toast("Couldn't save: " + error.message);
    const r = rows.find((x) => x.id === id); Object.assign(r, patch);
    renderStats(); renderTabs(); renderRows(); openDrawer(id, true);
    toast(msg);
  }

  $("drawerBody").addEventListener("click", async (e) => {
    if (e.target.closest("[data-close]")) return closeDrawer();
    if ($("drawer").dataset.kind === "content") return;
    const id = $("drawer").dataset.id, r = rows.find((x) => x.id === id);
    const st = e.target.closest("[data-status]");
    if (st && st.dataset.status !== r.status) return update(id, { status: st.dataset.status }, `Marked as ${st.dataset.status}`);
    if (e.target.closest("[data-savenotes]")) return update(id, { admin_notes: $("dNotes").value.trim() || null }, "Notes saved");
    if (e.target.closest("[data-copy]")) {
      try { await navigator.clipboard.writeText(confirmMsg(r)); toast("Confirmation message copied — paste it in Messenger or SMS"); }
      catch { toast("Couldn't copy. Select the text manually."); }
      return;
    }
    if (e.target.closest("[data-del]")) {
      $("dDel").innerHTML = `<div class="d-confirm">Delete <strong>${esc(r.ref)}</strong> for ${esc(r.full_name)}? This can't be undone. Tip: use “Cancelled” to keep a record instead.
        <div class="row"><button type="button" class="btn btn-outline ad-sm" data-delno>Keep it</button><button type="button" class="btn ad-sm" style="background:#A3361C;color:#fff" data-delyes>Delete</button></div></div>`;
      return;
    }
    if (e.target.closest("[data-delno]")) return ($("dDel").innerHTML = "");
    if (e.target.closest("[data-delyes]")) {
      const { error } = await sb.from("bookings").delete().eq("id", id);
      if (error) return toast("Couldn't delete: " + error.message);
      rows = rows.filter((x) => x.id !== id);
      closeDrawer(); renderStats(); renderTabs(); renderRows(); toast("Booking deleted");
    }
  });

  /* ---------- Toolbar ---------- */
  $("tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; F.status = b.dataset.s; renderTabs(); renderRows(); });
  $("whenSel").onchange = (e) => { F.when = e.target.value; renderTabs(); renderRows(); };
  $("tourSel").onchange = (e) => { F.tour = e.target.value; renderTabs(); renderRows(); };
  $("searchIn").oninput = (e) => { F.q = e.target.value; renderTabs(); renderRows(); };
  $("refreshBtn").onclick = () => load().then(() => toast("Up to date"));
  $("rows").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-id]"); if (tr) openDrawer(tr.dataset.id); });
  $("rows").addEventListener("keydown", (e) => { if (e.key === "Enter") { const tr = e.target.closest("tr[data-id]"); if (tr) openDrawer(tr.dataset.id); } });
  $("scrim").onclick = closeDrawer;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  $("csvBtn").onclick = () => {
    const list = filtered(false);
    const cols = ["ref", "created_at", "status", "tour_name", "travel_date", "pax", "tour_type", "full_name", "phone", "email", "pickup", "unit_price", "est_total", "notes", "admin_notes", "receipt_url", "receipt_at"];
    const cell = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const csv = [cols.join(","), ...list.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
    a.download = `kuya-eldin-bookings-${today()}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  };

  setMode("signin");
  window.KE = { sb, toast, esc, peso, openPanel: (html) => { delete $("drawer").dataset.inq; $("drawerBody").innerHTML = html; $("drawer").dataset.id = ""; $("drawer").dataset.kind = "content"; $("drawer").scrollTop = 0; $("scrim").hidden = false; $("drawer").classList.add("open"); $("drawer").setAttribute("aria-hidden", "false"); }, closePanel: closeDrawer };
}
