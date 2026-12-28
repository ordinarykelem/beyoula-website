// Counts visits: which step was reached and where the visit came from. No names, no cookies.
// The key below is the public one. The database only lets it add rows, never read them.
(() => {
  const URL_ = "https://dugstoziyhpfzkbapnkf.supabase.co", KEY = "sb_publishable_UU6nQn8Dn_DBhuskhZ5AWg_mXQVAN3v";
  const NAMES = ["facebook", "instagram", "whatsapp", "google"];
  const get = (s, k) => { try { return s.getItem(k); } catch { return null; } };
  const set = (s, k, v) => { try { s.setItem(k, v); } catch { /* private mode */ } };
  // Search engines and link previews read pages too. They are not people.
  const robot = navigator.webdriver || /bot\b|bot\/|crawl|spider|google-|googleother|inspectiontool|lighthouse|headless|facebookexternalhit|preview|slurp/i.test(navigator.userAgent.replace(/cubot/gi, ""));
  const q = new URLSearchParams(location.search);
  if (q.has("counttest")) set(sessionStorage, "by_test", "1");
  let source = get(sessionStorage, "by_source");
  if (!source) {
    const said = (q.get("from") || q.get("utm_source") || "").toLowerCase(), hint = `${document.referrer} ${navigator.userAgent}`.toLowerCase();
    source = NAMES.includes(said) ? said
      : /instagram/.test(hint) ? "instagram"
      : /facebook\.|fb\.com|fban|fbav/.test(hint) ? "facebook"
      : /whatsapp|wa\.me/.test(hint) ? "whatsapp"
      : /\/\/(www\.)?google\./.test(hint) ? "google"
      : document.referrer && new URL(document.referrer).host !== location.host ? "other" : "direct";
    set(sessionStorage, "by_source", source);
  }
  let visit = get(sessionStorage, "by_visit");
  if (!visit) {
    visit = crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
    set(sessionStorage, "by_visit", visit);
  }
  const add = (table, row) => fetch(`${URL_}/rest/v1/${table}`, { method: "POST", keepalive: true, headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row) });
  // The owner's own phone and robots are left out.
  const counts = (location.hostname === "beyoula.app" || get(sessionStorage, "by_test")) && !get(localStorage, "by_owner") && (!robot || get(sessionStorage, "by_test"));
  const step = (name) => {
    if (!counts || get(sessionStorage, `by_${name}`)) return;
    set(sessionStorage, `by_${name}`, "1");
    add("visit_steps", { visit, step: name, source }).catch(() => {});
  };
  window.beyoula = { add, step, source };
  const p = location.pathname;
  step(p.startsWith("/crm") ? "app" : p.startsWith("/start") ? "form" : "site");
  addEventListener("click", (e) => { if (e.target.closest?.('a[href*="wa.me/233549674796"]')) step("whatsapp"); }, true);
})();
