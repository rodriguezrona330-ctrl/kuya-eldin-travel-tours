/* Kuya Eldin admin — Packages, Gallery and Videos (content shown on the public website) */
{
  const $ = (id) => document.getElementById(id);
  const BUCKET = "media";
  let K, pkgs = [], gal = [], vids = [], loaded = {};

  /* ---------- Tabs ---------- */
  const side = $("side"), scrim = $("sideScrim");
  const closeSide = () => { side.classList.remove("open"); scrim.hidden = true; };
  $("burger").onclick = () => { side.classList.add("open"); scrim.hidden = false; };
  scrim.onclick = closeSide;
  function tab(name) {
    closeSide();
    $("mTitle").textContent = name[0].toUpperCase() + name.slice(1);
    document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
    document.querySelectorAll("[data-sec]").forEach((s) => (s.hidden = s.dataset.sec !== name));
    if (name === "inquiries") loadInq();
    if (name === "packages" && !loaded.p) loadPkgs();
    if (name === "gallery" && !loaded.g) loadGal();
    if (name === "videos" && !loaded.v) loadVids();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
  window.addEventListener("ke:ready", () => { K = window.KE; loadInq(); clearInterval(window.__inqT); window.__inqT = setInterval(loadInq, 60000); });

  /* ---------- Helpers ---------- */
  const esc = (s) => K.esc(s);
  const lines = (s) => String(s || "").split("\n").map((x) => x.trim()).filter(Boolean);
  const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70) || "package";
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const publicUrl = (path) => K.sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  const ownPath = (url) => { const m = String(url || "").split(`/storage/v1/object/public/${BUCKET}/`); return m.length === 2 ? decodeURIComponent(m[1]) : null; };
  const removeFile = async (url) => { const p = ownPath(url); if (p) await K.sb.storage.from(BUCKET).remove([p]); };

  // Shrink photos before upload so the website stays fast
  function shrinkImage(file, max = 1600, quality = 0.85) {
    return new Promise((ok, no) => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => (b ? ok(b) : no(new Error("Couldn't read that photo."))), "image/jpeg", quality);
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => no(new Error(`“${file.name}” isn't a photo we can read.`));
      img.src = URL.createObjectURL(file);
    });
  }
  async function upload(path, blob, type) {
    const { error } = await K.sb.storage.from(BUCKET).upload(path, blob, { contentType: type, upsert: false, cacheControl: "31536000" });
    if (error) throw error;
    return publicUrl(path);
  }
  // Grab a poster frame from a video file
  function videoPoster(file) {
    return new Promise((ok) => {
      const v = document.createElement("video");
      v.muted = true; v.playsInline = true; v.preload = "auto";
      v.src = URL.createObjectURL(file);
      v.onloadedmetadata = () => { v.currentTime = Math.min(1.5, (v.duration || 2) / 3); };
      v.onseeked = () => {
        const s = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
        const c = document.createElement("canvas");
        c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        c.toBlob((b) => { URL.revokeObjectURL(v.src); ok(b); }, "image/jpeg", 0.82);
      };
      v.onerror = () => ok(null);
      setTimeout(() => ok(null), 15000);
    });
  }
  async function swapSort(table, list, i, dir, reload) {
    const a = list[i], b = list[i + dir];
    if (!a || !b) return;
    const sa = a.sort, sb2 = b.sort === a.sort ? a.sort + dir : b.sort;
    const r1 = await K.sb.from(table).update({ sort: sb2 }).eq("id", a.id);
    const r2 = await K.sb.from(table).update({ sort: sa }).eq("id", b.id);
    if (r1.error || r2.error) K.toast("Couldn't reorder: " + (r1.error || r2.error).message);
    reload();
  }


  /* =====================================================
     INQUIRIES
     ===================================================== */
  let inq = [], IF = { status: "new", q: "" };
  const IST = ["new", "replied", "closed"];
  async function loadInq() {
    const { data, error } = await K.sb.from("inquiries").select("*").order("created_at", { ascending: false }).limit(1000);
    if (error) { if (!/does not exist|schema cache/i.test(error.message)) K.toast("Couldn't load inquiries: " + error.message); return; }
    inq = data || [];
    const n = inq.filter((x) => x.status === "new").length, b = $("navInq");
    b.textContent = n; b.hidden = !n;
    $("inqSync").textContent = `${inq.length} message${inq.length === 1 ? "" : "s"} · updated ${new Date().toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}`;
    renderInq();
    const dr = $("drawer");
    if (dr.classList.contains("open") && dr.dataset.kind === "content" && dr.dataset.inq) openInq(dr.dataset.inq, true);
  }
  const inqList = (ignore) => {
    const q = IF.q.toLowerCase().replace(/\s+/g, "");
    return inq.filter((x) => (ignore || IF.status === "all" || x.status === IF.status) &&
      (!q || (x.ref + x.full_name + (x.phone || "") + (x.email || "")).toLowerCase().replace(/\s+/g, "").includes(q)));
  };
  function renderInq() {
    const base = inqList(true);
    $("inqTabs").innerHTML = ["new", "replied", "closed", "all"].map((s) => `<button type="button" data-is="${s}" class="${IF.status === s ? "on" : ""}">${s[0].toUpperCase() + s.slice(1)}<b>${s === "all" ? base.length : base.filter((x) => x.status === s).length}</b></button>`).join("");
    const list = inqList(false);
    const ago = (iso) => { const m = Math.round((Date.now() - new Date(iso)) / 6e4); return m < 60 ? `${m || 1} min ago` : m < 1440 ? `${Math.round(m / 60)} hr ago` : new Date(iso).toLocaleDateString("en-PH", { month: "short", day: "numeric" }); };
    $("inqRows").innerHTML = list.map((x) => `
      <tr data-iq="${x.id}" tabindex="0">
        <td data-c="ref"><span class="ad-ref">${esc(x.ref)}</span></td>
        <td data-c="guest" class="ad-guest"><strong>${esc(x.full_name)}</strong><span>${esc(x.phone || x.email || "")}</span></td>
        <td data-c="tour">${esc(x.topic)}${x.tour_name ? `<span class="iq-sub">${esc(x.tour_name)}</span>` : ""}</td>
        <td data-c="msg" class="iq-msg">${esc(x.message)}</td>
        <td data-c="date" class="ad-date">${ago(x.created_at)}</td>
        <td data-c="status"><span class="pill-s iq-${x.status}">${x.status}</span></td>
      </tr>`).join("");
    const e = $("inqEmpty"); e.hidden = list.length > 0;
    if (!list.length) e.innerHTML = inq.length ? "<strong>Nothing here.</strong>Try another tab or clear the search." : "<strong>No inquiries yet.</strong>Messages from the Contact page will appear here.";
  }
  function replyMsg(x) {
    return `Hi ${x.full_name.split(" ")[0]}! This is Kuya Eldin Travel & Tour. Thank you for your message (${x.ref}). `;
  }
  function openInq(id, keep) {
    const x = inq.find((i) => i.id === id); if (!x) return;
    const tel = (x.phone || "").replace(/[^\d+]/g, "");
    K.openPanel(`
      <div class="d-top"><div><h2 id="dTitle">${esc(x.ref)}</h2><small>Received ${new Date(x.created_at).toLocaleString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></div><button class="d-close" type="button" aria-label="Close" data-close>&times;</button></div>
      <span class="pill-s iq-${x.status}">${x.status}</span>
      <div class="d-sec" style="margin-top:16px"><h3>Message</h3>
        <p class="iq-full">${esc(x.message)}</p>
        <dl class="d-list" style="margin-top:12px">
          <div><dt>About</dt><dd>${esc(x.topic)}</dd></div>
          ${x.tour_name ? `<div><dt>Tour</dt><dd>${esc(x.tour_name)}</dd></div>` : ""}
          ${x.travel_month ? `<div><dt>When</dt><dd>${esc(x.travel_month)}</dd></div>` : ""}
          ${x.pax ? `<div><dt>People</dt><dd>${x.pax}</dd></div>` : ""}
        </dl></div>
      <div class="d-sec"><h3>From</h3>
        <dl class="d-list"><div><dt>Name</dt><dd>${esc(x.full_name)}</dd></div>
          ${x.phone ? `<div><dt>Mobile</dt><dd>${esc(x.phone)}</dd></div>` : ""}
          ${x.email ? `<div><dt>Email</dt><dd>${esc(x.email)}</dd></div>` : ""}</dl>
        <div class="d-contact">
          ${x.phone ? `<a href="tel:${esc(tel)}">Call</a><a href="sms:${esc(tel)}">Text</a>` : ""}
          ${x.email ? `<a href="mailto:${esc(x.email)}?subject=${encodeURIComponent("Re: your Kuya Eldin inquiry " + x.ref)}">Email</a>` : ""}
          <button type="button" data-iqcopy>Copy reply opener</button>
        </div></div>
      <div class="d-sec"><h3>Status</h3><div class="d-status" style="grid-template-columns:repeat(3,minmax(0,1fr))">${IST.map((s) => `<button type="button" data-iqs="${s}" class="${x.status === s ? "on" : ""}">${s}</button>`).join("")}</div></div>
      <div class="d-sec d-notes"><h3>Private notes</h3><textarea id="iqNotes" maxlength="2000" placeholder="What you told them, follow-up date…">${esc(x.admin_notes || "")}</textarea>
        <button type="button" class="btn btn-green ad-sm" data-iqsave>Save notes</button></div>
      <div class="d-sec"><button type="button" class="d-danger" data-iqdel>Delete this message</button><div id="iqDel"></div></div>`);
    const dr = $("drawer"); dr.dataset.inq = id;
    if (keep) return;
    if (x.status === "new") { /* opening doesn't change status: Rolex marks it replied himself */ }
    const box = $("drawerBody");
    box.onclick = async (e) => {
      const upd = async (patch, msg) => {
        const { error } = await K.sb.from("inquiries").update(patch).eq("id", id);
        if (error) return K.toast("Couldn't save: " + error.message);
        Object.assign(x, patch); K.toast(msg); loadInq();
      };
      const s = e.target.closest("[data-iqs]");
      if (s && s.dataset.iqs !== x.status) return upd({ status: s.dataset.iqs }, `Marked as ${s.dataset.iqs}`);
      if (e.target.closest("[data-iqsave]")) return upd({ admin_notes: $("iqNotes").value.trim() || null }, "Notes saved");
      if (e.target.closest("[data-iqcopy]")) { try { await navigator.clipboard.writeText(replyMsg(x)); K.toast("Copied — paste it into your text or email"); } catch { K.toast("Couldn't copy."); } return; }
      if (e.target.closest("[data-iqdel]")) { $("iqDel").innerHTML = `<div class="d-confirm">Delete <strong>${esc(x.ref)}</strong> from ${esc(x.full_name)}? This can't be undone. Tip: use “Closed” to keep a record.<div class="row"><button type="button" class="btn btn-outline ad-sm" data-iqno>Keep it</button><button type="button" class="btn ad-sm" style="background:#A3361C;color:#fff" data-iqyes>Delete</button></div></div>`; return; }
      if (e.target.closest("[data-iqno]")) return ($("iqDel").innerHTML = "");
      if (e.target.closest("[data-iqyes]")) {
        const { error } = await K.sb.from("inquiries").delete().eq("id", id);
        if (error) return K.toast("Couldn't delete: " + error.message);
        K.closePanel(); K.toast("Message deleted"); loadInq();
      }
    };
  }
  $("inqTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-is]"); if (b) { IF.status = b.dataset.is; renderInq(); } });
  $("inqSearch").oninput = (e) => { IF.q = e.target.value; renderInq(); };
  $("inqRefresh").onclick = () => loadInq().then(() => K.toast("Up to date"));
  $("inqRows").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-iq]"); if (tr) openInq(tr.dataset.iq); });
  $("inqRows").addEventListener("keydown", (e) => { if (e.key === "Enter") { const tr = e.target.closest("tr[data-iq]"); if (tr) openInq(tr.dataset.iq); } });

  /* =====================================================
     PACKAGES
     ===================================================== */
  async function loadPkgs() {
    const { data, error } = await K.sb.from("tours").select("*").order("sort").order("name");
    if (error) return K.toast("Couldn't load packages: " + error.message);
    pkgs = data; loaded.p = true; renderPkgs();
  }
  function renderPkgs() {
    $("pkRows").innerHTML = pkgs.map((p, i) => `
      <tr data-pk="${esc(p.id)}" tabindex="0">
        <td data-c="name"><div class="pk-name"><span class="pk-thumb" style="background-image:url('${esc(p.img || "")}')"></span><div><strong>${esc(p.name)}</strong>${p.badge ? `<span>${esc(p.badge)}</span>` : ""}</div></div></td>
        <td data-c="dur">${esc(p.duration || p.days + " days")}</td>
        <td data-c="price" class="num">${p.price == null ? "On request" : K.peso(p.price)}</td>
        <td data-c="live"><span class="pill-s ${p.active ? "confirmed" : "cancelled"}">${p.active ? "Live" : "Hidden"}</span></td>
        <td data-c="ord" class="num"><div class="ord"><button type="button" data-up="${i}" aria-label="Move up" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" data-down="${i}" aria-label="Move down" ${i === pkgs.length - 1 ? "disabled" : ""}>↓</button></div></td>
      </tr>`).join("") || `<tr><td colspan="5" class="ad-empty">No packages yet.</td></tr>`;
  }
  $("pkRows").addEventListener("click", (e) => {
    const up = e.target.closest("[data-up]"), dn = e.target.closest("[data-down]");
    if (up) return swapSort("tours", pkgs, +up.dataset.up, -1, loadPkgs);
    if (dn) return swapSort("tours", pkgs, +dn.dataset.down, 1, loadPkgs);
    const tr = e.target.closest("tr[data-pk]");
    if (tr) editPkg(pkgs.find((p) => p.id === tr.dataset.pk));
  });
  $("pkRows").addEventListener("keydown", (e) => { if (e.key === "Enter") { const tr = e.target.closest("tr[data-pk]"); if (tr) editPkg(pkgs.find((p) => p.id === tr.dataset.pk)); } });
  $("addPkg").onclick = () => editPkg(null);

  const dayBlock = (d = {}, i = 0) => `
    <div class="pe-day" data-day>
      <div class="pe-day-head"><strong>Day ${i + 1}</strong><div class="ord"><button type="button" data-dup aria-label="Move day up">↑</button><button type="button" data-ddown aria-label="Move day down">↓</button><button type="button" data-drem aria-label="Remove day">✕</button></div></div>
      <div class="row2">
        <div class="field"><label>Place / title</label><input data-k="title" value="${esc(d.title || "")}" placeholder="e.g. Dahilayan"></div>
        <div class="field"><label>Overnight (optional)</label><input data-k="stay" value="${esc(d.stay || "")}" placeholder="e.g. CDO City"></div>
      </div>
      <div class="field"><label>Stops — one per line</label><textarea data-k="spots" rows="5">${esc((d.spots || []).join("\n"))}</textarea></div>
    </div>`;

  function editPkg(p) {
    const isNew = !p;
    p = p || { id: "", name: "", duration: "", days: 1, price: null, price_note: "per person", setup: "Joiner & Exclusive", badge: "", tagline: "", img: "", route: [], itinerary: [{ title: "", spots: [] }], inclusions: [], exclusions: [], active: true };
    K.openPanel(`
      <div class="d-top"><div><h2 id="dTitle">${isNew ? "New package" : esc(p.name)}</h2><small>${isNew ? "Fill in the details, then save." : "Changes show on the website after saving."}</small></div><button class="d-close" type="button" aria-label="Close" data-close>&times;</button></div>
      <form class="form pe" id="pkForm" novalidate>
        <div class="field"><label for="pe-name">Package name</label><input id="pe-name" value="${esc(p.name)}" placeholder="e.g. 3D2N Bukidnon – CDO Tour" maxlength="90"></div>
        <div class="row2">
          <div class="field"><label for="pe-dur">Duration label</label><input id="pe-dur" value="${esc(p.duration || "")}" placeholder="3 Days · 2 Nights"></div>
          <div class="field"><label for="pe-days">Number of days</label><input id="pe-days" type="number" min="1" max="30" value="${p.days || 1}"></div>
        </div>
        <div class="row2">
          <div class="field"><label for="pe-price">Price per person (₱)</label><input id="pe-price" type="number" min="0" step="1" value="${p.price == null ? "" : Number(p.price)}" placeholder="Leave blank = on request"></div>
          <div class="field"><label for="pe-note">Price note</label><input id="pe-note" value="${esc(p.price_note || "")}" placeholder="per person"></div>
        </div>
        <div class="row2">
          <div class="field"><label for="pe-setup">Tour type</label><select id="pe-setup">${["Joiner & Exclusive", "Joiner", "Exclusive"].map((o) => `<option ${o === p.setup ? "selected" : ""}>${o}</option>`).join("")}</select></div>
          <div class="field"><label for="pe-badge">Badge (optional)</label><input id="pe-badge" value="${esc(p.badge || "")}" placeholder="e.g. Most Popular" maxlength="24"></div>
        </div>
        <div class="field"><label for="pe-tag">Short description</label><textarea id="pe-tag" rows="2" maxlength="200">${esc(p.tagline || "")}</textarea></div>
        <div class="field"><label for="pe-route">Route — separate with commas</label><input id="pe-route" value="${esc((p.route || []).join(", "))}" placeholder="Dahilayan, Impasug-ong, Cagayan de Oro"></div>
        <div class="field"><label>Cover photo</label>
          <div class="pe-photo"><span class="pe-prev" id="pe-prev" style="background-image:url('${esc(p.img || "")}')"></span>
            <div><label class="btn btn-outline ad-sm ad-upload">Upload photo<input type="file" id="pe-file" accept="image/jpeg,image/png,image/webp" hidden></label><input type="hidden" id="pe-img" value="${esc(p.img || "")}"><p class="ad-sub" id="pe-imgmsg" style="margin-top:6px"></p></div></div></div>

        <div class="d-sec"><h3>Itinerary</h3><div id="pe-days-list">${(p.itinerary || []).map(dayBlock).join("")}</div>
          <button type="button" class="btn btn-outline ad-sm" id="pe-addday">+ Add day</button></div>
        <div class="d-sec">
          <div class="field"><label for="pe-inc">Included — one per line</label><textarea id="pe-inc" rows="6">${esc((p.inclusions || []).join("\n"))}</textarea></div>
          <div class="field" style="margin-top:12px"><label for="pe-exc">Not included — one per line</label><textarea id="pe-exc" rows="6">${esc((p.exclusions || []).join("\n"))}</textarea></div>
        </div>
        <label class="agree" style="margin-top:6px"><input type="checkbox" id="pe-active" ${p.active ? "checked" : ""}> Show this package on the website</label>
        <p class="form-err" id="pe-err" role="alert"></p>
        <button type="submit" class="btn btn-green btn-block" id="pe-save">${isNew ? "Create package" : "Save changes"}</button>
      </form>
      ${isNew ? "" : `<div class="d-sec"><button type="button" class="d-danger" id="pe-del">Delete this package</button><div id="pe-delbox"></div></div>`}`);

    const box = $("drawerBody");
    const renumber = () => box.querySelectorAll("[data-day]").forEach((d, i) => (d.querySelector("strong").textContent = `Day ${i + 1}`));
    $("pe-addday").onclick = () => { $("pe-days-list").insertAdjacentHTML("beforeend", dayBlock({}, box.querySelectorAll("[data-day]").length)); };
    box.onclick = async (e) => {
      const day = e.target.closest("[data-day]");
      if (e.target.closest("[data-drem]")) { day.remove(); renumber(); }
      if (e.target.closest("[data-dup]") && day.previousElementSibling) { day.parentNode.insertBefore(day, day.previousElementSibling); renumber(); }
      if (e.target.closest("[data-ddown]") && day.nextElementSibling) { day.parentNode.insertBefore(day.nextElementSibling, day); renumber(); }
      if (e.target.id === "pe-del") {
        $("pe-delbox").innerHTML = `<div class="d-confirm">Delete <strong>${esc(p.name)}</strong>? If it already has bookings it can't be deleted — untick “Show this package on the website” instead.
          <div class="row"><button type="button" class="btn btn-outline ad-sm" data-pkno>Keep it</button><button type="button" class="btn ad-sm" style="background:#A3361C;color:#fff" data-pkyes>Delete</button></div></div>`;
      }
      if (e.target.closest("[data-pkno]")) $("pe-delbox").innerHTML = "";
      if (e.target.closest("[data-pkyes]")) {
        const { error } = await K.sb.from("tours").delete().eq("id", p.id);
        if (error) { $("pe-delbox").innerHTML = `<p class="form-err">${/foreign key|violates/i.test(error.message) ? "This package has bookings, so it can't be deleted. Hide it from the website instead." : esc(error.message)}</p>`; return; }
        K.closePanel(); K.toast("Package deleted"); loadPkgs();
      }
    };
    $("pe-file").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      $("pe-imgmsg").textContent = "Uploading…";
      try {
        const blob = await shrinkImage(f, 1600);
        const url = await upload(`packages/${uid()}.jpg`, blob, "image/jpeg");
        $("pe-img").value = url; $("pe-prev").style.backgroundImage = `url('${url}')`;
        $("pe-imgmsg").textContent = "Photo ready — click Save to apply.";
      } catch (err) { $("pe-imgmsg").textContent = "Upload failed: " + err.message; }
    };
    $("pkForm").onsubmit = async (e) => {
      e.preventDefault();
      const name = $("pe-name").value.trim();
      const priceRaw = $("pe-price").value.trim();
      const days = [...box.querySelectorAll("[data-day]")].map((d) => {
        const g = (k) => d.querySelector(`[data-k="${k}"]`).value.trim();
        const o = { title: g("title"), spots: lines(g("spots")) };
        if (g("stay")) o.stay = g("stay");
        return o;
      }).filter((d) => d.title || d.spots.length);
      const row = {
        name, duration: $("pe-dur").value.trim() || null, days: Math.max(1, parseInt($("pe-days").value, 10) || 1),
        price: priceRaw === "" ? null : Math.round(Number(priceRaw)), price_note: $("pe-note").value.trim() || "per person",
        setup: $("pe-setup").value, badge: $("pe-badge").value.trim() || null, tagline: $("pe-tag").value.trim() || null,
        route: $("pe-route").value.split(",").map((x) => x.trim()).filter(Boolean), img: $("pe-img").value || null,
        itinerary: days, inclusions: lines($("pe-inc").value), exclusions: lines($("pe-exc").value), active: $("pe-active").checked,
      };
      const err = !name ? "Please enter a package name." : priceRaw !== "" && !(Number(priceRaw) >= 0) ? "Price must be a number." : !days.length ? "Add at least one itinerary day." : "";
      if (err) return ($("pe-err").textContent = err);
      $("pe-save").disabled = true;
      let res;
      if (isNew) {
        let id = slug(name), n = 2;
        while (pkgs.some((x) => x.id === id)) id = `${slug(name)}-${n++}`;
        row.id = id; row.sort = (pkgs.reduce((m, x) => Math.max(m, x.sort), 0) || 0) + 1;
        res = await K.sb.from("tours").insert(row);
      } else {
        res = await K.sb.from("tours").update(row).eq("id", p.id);
        if (!res.error && p.img && p.img !== row.img) removeFile(p.img);
      }
      $("pe-save").disabled = false;
      if (res.error) return ($("pe-err").textContent = res.error.message);
      K.closePanel(); K.toast(isNew ? "Package created" : "Package saved"); loadPkgs();
    };
  }

  /* =====================================================
     GALLERY
     ===================================================== */
  async function loadGal() {
    const { data, error } = await K.sb.from("gallery").select("*").order("sort").order("created_at");
    if (error) return K.toast("Couldn't load gallery: " + error.message);
    gal = data; loaded.g = true; renderGal();
  }
  function renderGal() {
    const wides = gal.filter((g) => g.wide).length, slots = gal.length + wides;
    $("galCount").textContent = `${gal.length} photo${gal.length === 1 ? "" : "s"} · shown in this order on the Gallery page${slots % 4 ? ` · tip: the last row has ${slots % 4} of 4 spots filled` : " · rows are all full"}`;
    $("galGrid").innerHTML = gal.map((g, i) => `
      <div class="gal-item" data-g="${g.id}">
        <div class="gal-img" style="background-image:url('${esc(g.img)}')">${g.wide ? '<span class="gal-wide">Wide</span>' : ""}</div>
        <input class="gal-cap" data-cap value="${esc(g.caption)}" placeholder="Caption" maxlength="160" aria-label="Caption">
        <div class="gal-act">
          <div class="ord"><button type="button" data-gup ${i === 0 ? "disabled" : ""} aria-label="Move earlier">←</button><button type="button" data-gdown ${i === gal.length - 1 ? "disabled" : ""} aria-label="Move later">→</button></div>
          <label class="gal-chk"><input type="checkbox" data-wide ${g.wide ? "checked" : ""}> Wide</label>
          <button type="button" class="gal-del" data-gdel aria-label="Delete photo">Delete</button>
        </div>
        <div class="gal-confirm" hidden>Delete this photo? <button type="button" data-gno>Keep</button><button type="button" data-gyes>Delete</button></div>
      </div>`).join("") || `<div class="ad-empty"><strong>No photos yet.</strong>Upload photos to show them on the Gallery page.</div>`;
  }
  $("galGrid").addEventListener("click", async (e) => {
    const it = e.target.closest("[data-g]"); if (!it) return;
    const i = gal.findIndex((g) => g.id === it.dataset.g), g = gal[i];
    if (e.target.closest("[data-gup]")) return swapSort("gallery", gal, i, -1, loadGal);
    if (e.target.closest("[data-gdown]")) return swapSort("gallery", gal, i, 1, loadGal);
    if (e.target.closest("[data-gdel]")) return (it.querySelector(".gal-confirm").hidden = false);
    if (e.target.closest("[data-gno]")) return (it.querySelector(".gal-confirm").hidden = true);
    if (e.target.closest("[data-gyes]")) {
      const { error } = await K.sb.from("gallery").delete().eq("id", g.id);
      if (error) return K.toast("Couldn't delete: " + error.message);
      removeFile(g.img); K.toast("Photo deleted"); loadGal();
    }
  });
  $("galGrid").addEventListener("change", async (e) => {
    const it = e.target.closest("[data-g]"); if (!it) return;
    const g = gal.find((x) => x.id === it.dataset.g);
    if (e.target.matches("[data-wide]")) {
      const { error } = await K.sb.from("gallery").update({ wide: e.target.checked }).eq("id", g.id);
      if (error) return K.toast("Couldn't save: " + error.message);
      g.wide = e.target.checked; renderGal(); K.toast(g.wide ? "Photo set to wide" : "Photo set to normal");
    }
    if (e.target.matches("[data-cap]")) {
      const caption = e.target.value.trim();
      const { error } = await K.sb.from("gallery").update({ caption }).eq("id", g.id);
      if (error) return K.toast("Couldn't save caption: " + error.message);
      g.caption = caption; K.toast("Caption saved");
    }
  });
  $("galFile").onchange = async (e) => {
    const files = [...e.target.files]; e.target.value = "";
    if (!files.length) return;
    const prog = $("galProg"); prog.hidden = false;
    let sort = gal.reduce((m, x) => Math.max(m, x.sort), 0), done = 0, failed = [];
    for (const f of files) {
      prog.textContent = `Uploading ${done + 1} of ${files.length}…`;
      try {
        const blob = await shrinkImage(f, 1600);
        const url = await upload(`gallery/${uid()}.jpg`, blob, "image/jpeg");
        const caption = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b(img|dsc|image)\s*\d+\b/gi, "").trim().slice(0, 160);
        const { error } = await K.sb.from("gallery").insert({ img: url, caption, sort: ++sort });
        if (error) throw error;
      } catch (err) { failed.push(f.name); }
      done++;
    }
    prog.textContent = failed.length ? `Uploaded ${files.length - failed.length} of ${files.length}. Couldn't upload: ${failed.join(", ")}` : `Uploaded ${files.length} photo${files.length > 1 ? "s" : ""}. Add captions below.`;
    setTimeout(() => (prog.hidden = true), 6000);
    loadGal();
  };

  /* =====================================================
     VIDEOS
     ===================================================== */
  async function loadVids() {
    const { data, error } = await K.sb.from("videos").select("*").order("sort").order("created_at");
    if (error) return K.toast("Couldn't load videos: " + error.message);
    vids = data; loaded.v = true; renderVids();
  }
  function renderVids() {
    $("vidList").innerHTML = vids.map((v, i) => `
      <div class="vid-item" data-v="${v.id}">
        <video src="${esc(v.src)}" poster="${esc(v.poster || "")}" preload="none" controls playsinline></video>
        <div class="vid-fields">
          <div class="field"><label>Small label</label><input data-vk="label" value="${esc(v.label)}" maxlength="40"></div>
          <div class="field"><label>Title</label><input data-vk="title" value="${esc(v.title)}" maxlength="80"></div>
          <div class="field"><label>Place</label><input data-vk="place" value="${esc(v.place)}" maxlength="80"></div>
          <div class="gal-act">
            <div class="ord"><button type="button" data-vup ${i === 0 ? "disabled" : ""} aria-label="Move earlier">↑</button><button type="button" data-vdown ${i === vids.length - 1 ? "disabled" : ""} aria-label="Move later">↓</button></div>
            <button type="button" class="gal-del" data-vdel>Delete video</button>
          </div>
          <div class="gal-confirm" hidden>Delete this video? <button type="button" data-vno>Keep</button><button type="button" data-vyes>Delete</button></div>
        </div>
      </div>`).join("") || `<div class="ad-empty"><strong>No videos yet.</strong>Upload an MP4 to show it on the Videos page.</div>`;
  }
  $("vidList").addEventListener("click", async (e) => {
    const it = e.target.closest("[data-v]"); if (!it) return;
    const i = vids.findIndex((v) => v.id === it.dataset.v), v = vids[i];
    if (e.target.closest("[data-vup]")) return swapSort("videos", vids, i, -1, loadVids);
    if (e.target.closest("[data-vdown]")) return swapSort("videos", vids, i, 1, loadVids);
    if (e.target.closest("[data-vdel]")) return (it.querySelector(".gal-confirm").hidden = false);
    if (e.target.closest("[data-vno]")) return (it.querySelector(".gal-confirm").hidden = true);
    if (e.target.closest("[data-vyes]")) {
      const { error } = await K.sb.from("videos").delete().eq("id", v.id);
      if (error) return K.toast("Couldn't delete: " + error.message);
      removeFile(v.src); removeFile(v.poster); K.toast("Video deleted"); loadVids();
    }
  });
  $("vidList").addEventListener("change", async (e) => {
    const k = e.target.dataset.vk; if (!k) return;
    const it = e.target.closest("[data-v]"), v = vids.find((x) => x.id === it.dataset.v);
    const val = e.target.value.trim();
    const { error } = await K.sb.from("videos").update({ [k]: val }).eq("id", v.id);
    if (error) return K.toast("Couldn't save: " + error.message);
    v[k] = val; K.toast("Saved");
  });
  $("vidFile").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    const prog = $("vidProg"); prog.hidden = false;
    if (f.size > 50 * 1024 * 1024) { prog.textContent = `“${f.name}” is ${(f.size / 1048576).toFixed(0)} MB. The limit is 50 MB — please send it to your web team to compress first.`; return; }
    try {
      prog.textContent = "Preparing video…";
      const poster = await videoPoster(f);
      const id = uid(), ext = (f.name.split(".").pop() || "mp4").toLowerCase();
      prog.textContent = `Uploading ${(f.size / 1048576).toFixed(1)} MB — keep this page open…`;
      const src = await upload(`videos/${id}.${ext}`, f, f.type || "video/mp4");
      const posterUrl = poster ? await upload(`videos/${id}.jpg`, poster, "image/jpeg") : null;
      const sort = vids.reduce((m, x) => Math.max(m, x.sort), 0) + 1;
      const title = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 80);
      const { error } = await K.sb.from("videos").insert({ src, poster: posterUrl, title, sort });
      if (error) throw error;
      prog.textContent = "Video uploaded. Add a title and place below.";
      setTimeout(() => (prog.hidden = true), 6000);
      loadVids();
    } catch (err) { prog.textContent = "Upload failed: " + err.message; }
  };
}
