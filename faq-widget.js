(function () {
  "use strict";
  // Pioneer Tattoo FAQ: builds the /faq page from the Google Sheet, with a built-in backup copy.
  // Edit questions in the sheet "Pioneer Tattoo - Website FAQ" (columns: Category, Question, Answer, Order, Show).
  var SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTeC7gO_1bNqB3j9r7OQxp5xjUxdRN_97QHthiUgrmXPnAE23LOsrcGeqw-kGkGMgvZUheemk4i3cmp/pub?output=csv";
  var FAQ_PATH = "/faq";
  var BACKUP = [{"c": "Location & Hours", "q": "Where is Pioneer Tattoo Company located?", "a": "We're at 935 Riverside Ave, Suite 3, Paso Robles, CA 93446. We've been tattooing in Paso Robles since 2021.", "o": 10}, {"c": "Location & Hours", "q": "What are your hours?", "a": "We're open Friday through Tuesday, 11 AM to 8 PM. We're closed Wednesday and Thursday.", "o": 20}, {"c": "Location & Hours", "q": "Where do I park?", "a": "We're in Alliance Square, the old checkered granary building at 10th and Riverside, a block and a half from Paso Robles City Park and the downtown square. Parking is free, with accessible spaces, and there's plenty of it.", "o": 30}, {"c": "Location & Hours", "q": "Do you take walk-ins?", "a": "For something small, call us at (805) 221-5357 or tap Text us on the site, and we'll tell you whether an artist is free. Anything medium-sized or larger starts with a free consult.", "o": 40}, {"c": "Location & Hours", "q": "Do you tattoo clients from outside Paso Robles?", "a": "Constantly. We regularly tattoo clients from Atascadero, Templeton, San Miguel, Creston, Santa Margarita, San Luis Obispo, Morro Bay, Cambria and Cayucos. People also drive up from Santa Barbara and Santa Maria, over from Fresno and Bakersfield, and down from the Bay Area, and we see plenty of visitors in town for a wine country weekend. If you're making the trip, book a consult ahead so we can plan the session around your drive.", "o": 50}, {"c": "Artists & Styles", "q": "Who are the artists at Pioneer Tattoo Company?", "a": "Dylan Richter, the shop's owner, and Bran Gomes. Each has a portfolio on the site: pick their name from the menu to see their work by style.", "o": 60}, {"c": "Artists & Styles", "q": "What styles of tattooing do you do?", "a": "Dylan's portfolio covers black and gray, blackwork, color, realism and cover-ups. Bran specializes in traditional tattooing, in both black and gray and color. We welcome all ideas and sizes, so bring yours in and we'll talk it through.", "o": 70}, {"c": "Artists & Styles", "q": "Have you won any awards?", "a": "We've been voted Best Tattoo Studio in North San Luis Obispo County five years in a row.", "o": 80}, {"c": "Booking & Consultations", "q": "How do I book?", "a": "Tap Book Now at the top of any page to book online. You can book a free 30-minute consult or a tattoo session. You can also fill out the Request an appointment form on the home page or on either artist's page, call us at (805) 221-5357, or tap Text us.", "o": 90}, {"c": "Booking & Consultations", "q": "Is the consultation free?", "a": "Yes. Consults are free and booked online as 30-minute appointments.", "o": 100}, {"c": "Booking & Consultations", "q": "Do I need a consultation before getting tattooed?", "a": "Consults are for medium-sized work and bigger projects, so we can plan size, placement and pricing properly. For something small, call or text the shop first.", "o": 110}, {"c": "Booking & Consultations", "q": "What happens during a consultation?", "a": "Consults take place in the studio. We'll trace the area, work out sizing and placement, talk through subject matter, and go over pricing.", "o": 120}, {"c": "Booking & Consultations", "q": "What should I bring to my consultation?", "a": "Bring any reference photos you have. Come ready to tell us whether you want color or black and gray, and which style you're after. Browsing Dylan's and Bran's portfolios first helps you pick the right artist.", "o": 130}, {"c": "Booking & Consultations", "q": "Do you require a deposit?", "a": "Yes. After your consult, a $100 deposit, by card or cash, books your tattoo appointment and holds your spot. The deposit is applied to the total cost of your tattoo at the end of your session, so it isn't an extra charge.", "o": 140}, {"c": "Booking & Consultations", "q": "What is your rescheduling policy?", "a": "You must reschedule at least 72 hours before your appointment's date and start time to keep your deposit in the system with no loss. Only one reschedule per project unless stated otherwise.", "o": 150}, {"c": "Booking & Consultations", "q": "Are deposits refundable?", "a": "Deposits are non-refundable under any circumstance.", "o": 160}, {"c": "Pricing & Payment", "q": "How much does a tattoo cost?", "a": "Pricing depends on size, placement, detail and whether the piece is color or black and gray, so call us at (805) 221-5357 or come in for a free consult and we'll quote it. Our shop minimum is $100 per person, and larger projects run $200 an hour. Some bigger pieces are quoted at a flat rate instead. You'll know the price before any needle touches skin.", "o": 170}, {"c": "Pricing & Payment", "q": "Do you have a shop minimum?", "a": "Yes, the shop minimum is $100 per person. If a few of you come in together for the same small tattoo, we can do $80 each. The minimum covers a sterile station, new needles and single-use supplies for every client, no matter how small the piece.", "o": 180}, {"c": "Pricing & Payment", "q": "What payment methods do you accept?", "a": "We accept cash, Cash App, Apple Pay, Google Pay, and Visa, Mastercard, American Express, Discover and JCB. Card payments in the studio carry a 4.5% processing fee.", "o": 190}, {"c": "Pricing & Payment", "q": "Should I tip my tattoo artist?", "a": "Tipping is never required, but it's always appreciated. If you'd like to, 15-20% of the total is a common range. A good review and sending your friends our way mean a lot too.", "o": 200}, {"c": "Pricing & Payment", "q": "Do you sell gift cards?", "a": "Yes. Buy an eGift card on the Gift Cards page and it's delivered by email. You can also check a gift card balance on that page.", "o": 210}, {"c": "Age & Eligibility", "q": "How old do I have to be to get a tattoo?", "a": "You must be 18 or older. California law prohibits tattooing anyone under 18, and there is no exception for parental consent.", "o": 220}, {"c": "Age & Eligibility", "q": "What ID do I need to bring?", "a": "Bring a valid, unexpired government-issued photo ID: a driver's license, state ID, passport or military ID. We check it every visit. No ID, no tattoo.", "o": 230}, {"c": "Age & Eligibility", "q": "Can I bring someone with me?", "a": "You're welcome to bring one guest. Our studio is small and we keep the area around each station clear so your artist can work. Please leave children and pets at home.", "o": 240}, {"c": "Age & Eligibility", "q": "Can I get tattooed if I'm pregnant, nursing, or on medication?", "a": "We don't tattoo clients who are pregnant or nursing. If you're on blood thinners, Accutane or immunosuppressants, or you're managing a condition like diabetes or a bleeding disorder, talk to your doctor first and let us know at your consult.", "o": 250}, {"c": "Before Your Appointment", "q": "How should I prepare for my tattoo?", "a": "Sleep well, eat a real meal beforehand, and drink plenty of water the day before and the day of. Skip alcohol for 24 hours, since it thins your blood. Don't sunburn the area. Bring a snack and a drink for longer sessions.", "o": 260}, {"c": "Before Your Appointment", "q": "What should I wear?", "a": "Wear something loose and comfortable that gives clean access to the area being tattooed, and that you don't mind getting ink or ointment on.", "o": 270}, {"c": "Before Your Appointment", "q": "Can I drink or take painkillers before getting tattooed?", "a": "No alcohol for 24 hours beforehand. We'll turn you away if you show up under the influence. Skip aspirin and ibuprofen too, since both thin your blood.", "o": 280}, {"c": "Before Your Appointment", "q": "Does getting a tattoo hurt? Do you have numbing cream?", "a": "It's uncomfortable, not unbearable. Most people describe it as a hot scratch. The outer arm, thigh and calf are easier, and the ribs, sternum, spine, hands, feet and inner elbow are sharper. We sell numbing cream ($25) on the Aftercare page if you want extra help, and you can always ask your artist for a break.", "o": 290}, {"c": "Before Your Appointment", "q": "How long does a tattoo take?", "a": "A small, simple piece can be done in under an hour. Palm-sized work with shading usually runs two to four hours. Half sleeves, back pieces and other large projects are booked across multiple sessions. We'll give you a realistic estimate at your consult.", "o": 300}, {"c": "Aftercare & Healing", "q": "How do I take care of a new tattoo?", "a": "Our full instructions are on the Aftercare page. In short: leave the wrap on for at least 2 hours. Wash with clean hands, warm (not hot) water, and an unscented antimicrobial liquid soap like Dial Gold. Skip lotion for the first 48 hours, and re-wrap the tattoo overnight on nights 1 and 2. Wash at least 3 times a day until it starts to flake, usually around day 4 or 5. Then wash 1-2 times a day and apply lotion 3-4 times a day for 3-4 weeks, until the shine goes away.", "o": 310}, {"c": "Aftercare & Healing", "q": "What lotion or ointment should I use?", "a": "Use Lubriderm Advanced Therapy, Aveeno, coconut oil, or any white, unscented name-brand lotion. Do NOT use petroleum-based products like Aquaphor, Vaseline, Neosporin or A&D, because they can pull ink out of the skin while it heals.", "o": 320}, {"c": "Aftercare & Healing", "q": "Do you sell aftercare products?", "a": "Yes. Ointment ($15), antimicrobial soap ($5), plastic wrap ($5) and numbing cream ($25) are available on the Aftercare page.", "o": 330}, {"c": "Aftercare & Healing", "q": "How long does a tattoo take to heal?", "a": "It usually starts flaking around day 4 or 5, and the shiny 'baby skin' stage lasts 3-4 weeks. Even after it's done peeling it's still healing, so keep it out of the sun for at least 6 weeks.", "o": 340}, {"c": "Aftercare & Healing", "q": "When can I swim or use a hot tub?", "a": "No ocean, pools, lakes, baths or hot tubs for at least 10 days. Showers are fine. Just don't submerge it.", "o": 350}, {"c": "Aftercare & Healing", "q": "Can I go to the gym after getting tattooed?", "a": "Give it two to three days, and longer if the tattoo is somewhere that stretches or rubs. Sweat, gym equipment and friction can irritate or infect a fresh tattoo.", "o": 360}, {"c": "Aftercare & Healing", "q": "How do I keep my tattoo from fading?", "a": "Keep it out of the sun for at least 6 weeks, and don't put sunscreen on it while it's healing. Once it's fully healed, always use SPF 50 or higher. Sun Bum is a good, more natural brand.", "o": 370}, {"c": "Aftercare & Healing", "q": "Do you offer free touch-ups?", "a": "Yes. Touch-ups are free on any tattoo done at Pioneer Tattoo Company within 6 months of your original session, as long as you followed your aftercare. Hands, feet, fingers and other high-wear areas are handled case by case.", "o": 380}, {"c": "What We Do", "q": "Do you do cover-ups?", "a": "Yes. Cover-ups are one of Dylan's specialties, and you can see examples under Dylan Richter > Coverups. The existing tattoo's size, age, darkness and placement all affect what's possible. Book a free consult and bring a clear, well-lit photo of it.", "o": 390}, {"c": "What We Do", "q": "Can you fix a tattoo done somewhere else?", "a": "Often, yes. Reworks of outside work are handled case by case. Bring it to a free consult and we'll tell you honestly what can be improved.", "o": 400}, {"c": "What We Do", "q": "Do you tattoo over scars or stretch marks?", "a": "Usually, as long as the scar is fully healed: generally at least a year old, flat, and no longer changing color. We'll look at it in person and set honest expectations first.", "o": 410}, {"c": "What We Do", "q": "Can I bring my own design?", "a": "Bring anything that helps us understand what you want. We won't copy another artist's tattoo line for line, but we'll take what you like about it and draw something that's yours.", "o": 420}, {"c": "What We Do", "q": "Do you do piercings?", "a": "No. Pioneer Tattoo Company is a tattoo-only studio.", "o": 430}, {"c": "Health & Safety", "q": "Is your studio licensed?", "a": "Yes. We're registered with San Luis Obispo County Public Health and operate under California's Safe Body Art Act. Every artist is bloodborne pathogen certified.", "o": 440}, {"c": "Health & Safety", "q": "How do you keep everything sterile?", "a": "Needles are single-use, opened in front of you, and disposed of in a sharps container. Every surface is barrier-filmed and disinfected between clients, and ink is poured into fresh single-use caps.", "o": 450}, {"c": "Health & Safety", "q": "Are your inks vegan?", "a": "Yes. We use Solid Ink, Dynamic Ink and Fusion Ink, all vegan. Tell us at your consult if you've reacted to a tattoo, jewelry or cosmetics before.", "o": 460}, {"c": "Merch & Contact", "q": "Do you sell merch?", "a": "Yes. The Merch page has the Owl Baseball Tee ($30-$35) and a Snapback ($40). The tee runs small and slim, so we suggest sizing up.", "o": 470}, {"c": "Merch & Contact", "q": "How do I get in touch?", "a": "Call (805) 221-5357, tap Text us on any page, or message us on Instagram (@pioneertc) or Facebook (@pioneertattooco). You can also email booknow@pioneertattoo.org.", "o": 480}];

  var ROOT_ID = "pt-faq-root", SCHEMA_ID = "pt-faq-schema", STYLE_ID = "pt-faq-style";
  var data = BACKUP, loaded = false, state = { cat: "All", q: "" }, observer = null;

  function onFaq() { return location.pathname.replace(/\/+$/, "").toLowerCase() === FAQ_PATH; }
  function slug(s) { return String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  // ---------- CSV ----------
  function parseCSV(text) {
    var rows = [], row = [], f = "", i = 0, q = false, c;
    while (i < text.length) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(f); rows.push(row); row = []; f = "";
      } else f += c;
      i++;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  function rowsToFaq(rows) {
    if (!rows.length) return [];
    var h = rows[0].map(function (x) { return x.trim().toLowerCase(); });
    var ix = { c: h.indexOf("category"), q: h.indexOf("question"), a: h.indexOf("answer"), o: h.indexOf("order"), s: h.indexOf("show") };
    if (ix.q < 0 || ix.a < 0) return [];
    var out = [];
    rows.slice(1).forEach(function (r, n) {
      var q = (r[ix.q] || "").trim(), a = (r[ix.a] || "").trim();
      var show = ix.s < 0 ? "yes" : (r[ix.s] || "").trim().toLowerCase();
      if (!q || !a || show === "no" || show === "n" || show === "false") return;
      var o = parseFloat(ix.o < 0 ? "" : r[ix.o]);
      out.push({ c: (ix.c < 0 ? "" : (r[ix.c] || "").trim()) || "General", q: q, a: a, o: isNaN(o) ? 100000 + n : o });
    });
    out.sort(function (x, y) { return x.o - y.o; });
    return out;
  }

  // ---------- schema (FAQPage JSON-LD) ----------
  function putSchema() {
    var old = document.getElementById(SCHEMA_ID);
    if (!onFaq()) { if (old) old.remove(); return; }
    var s = old || document.createElement("script");
    s.type = "application/ld+json"; s.id = SCHEMA_ID;
    s.text = JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      "mainEntity": data.map(function (d) {
        return { "@type": "Question", "name": d.q, "acceptedAnswer": { "@type": "Answer", "text": d.a } };
      })
    });
    if (!old) document.head.appendChild(s);
  }

  // ---------- rendering ----------
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }
  // Answer text stays plain text; only phone numbers and emails become links.
  function answerNode(text) {
    var p = el("p"), re = /(\(\d{3}\)\s?\d{3}-\d{4}|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) p.appendChild(document.createTextNode(text.slice(last, m.index)));
      var v = m[0], href = v.indexOf("@") > -1 ? "mailto:" + v : "tel:+1" + v.replace(/\D/g, "");
      p.appendChild(el("a", { href: href, text: v }));
      last = m.index + v.length;
    }
    if (last < text.length) p.appendChild(document.createTextNode(text.slice(last)));
    return p;
  }
  function css() {
    if (document.getElementById(STYLE_ID)) return;
    var s = el("style", { id: STYLE_ID });
    // Colors and fonts come from the Square theme's own settings, with the current values as fallbacks.
    s.textContent =
      ".pt-faq{--pt-bg:var(--site-background-color,#132A1F);--pt-text:#F2EDE3;--pt-accent:var(--primary-color,#9B804A);--pt-on-accent:var(--primary-contrast-color,#FFFFFF);" +
      "--pt-title:var(--title-font,'Playfair Display'),Georgia,serif;--pt-body:var(--body-font,'Libre Franklin'),helvetica,arial,sans-serif;--pt-ui:var(--button-font,'Libre Franklin'),helvetica,arial,sans-serif;" +
      "box-sizing:border-box;max-width:860px;margin:0 auto;padding:56px 20px 72px;background:var(--pt-bg);color:var(--pt-text);font-family:var(--pt-body);font-weight:var(--body-font-weight,400);font-size:16px;line-height:1.3}" +
      ".pt-faq *{box-sizing:border-box}" +
      ".pt-faq h1,.pt-faq h2,.pt-faq summary h3{font-family:var(--pt-title);font-weight:var(--title-font-weight,400);letter-spacing:-0.01em;line-height:1.1;color:var(--pt-text)}" +
      ".pt-faq h1{font-size:38.6px;margin:0 0 12px}" +
      ".pt-faq .pt-lede{margin:0 0 28px}" +
      ".pt-faq a{color:var(--pt-accent);text-decoration:underline}" +
      ".pt-faq input[type=search]{width:100%;height:48px;padding:0 16px;font-family:var(--pt-ui);font-size:16px;color:#1B1B1A;background:var(--pt-text);border:1px solid var(--pt-accent);border-radius:8px;margin:0 0 16px;-webkit-appearance:none}" +
      ".pt-faq input[type=search]::placeholder{color:#6b6559}" +
      ".pt-faq .pt-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 32px}" +
      ".pt-faq .pt-chips button{font-family:var(--pt-ui);font-weight:var(--button-font-weight,400);font-size:14px;letter-spacing:-0.01em;line-height:1;height:36px;padding:0 16px;border-radius:8px;border:1px solid var(--pt-accent);background:transparent;color:var(--pt-accent);cursor:pointer}" +
      ".pt-faq .pt-chips button[aria-pressed=true]{background:var(--pt-accent);color:var(--pt-on-accent)}" +
      ".pt-faq h2{font-size:29.7px;margin:40px 0 4px;padding-bottom:12px;border-bottom:1px solid var(--pt-accent)}" +
      ".pt-faq .pt-list>h2:first-child{margin-top:0}" +
      ".pt-faq details{border-bottom:1px solid rgba(242,237,227,.2)}" +
      ".pt-faq summary{list-style:none;cursor:pointer;padding:18px 40px 18px 0;position:relative}" +
      ".pt-faq summary::-webkit-details-marker{display:none}" +
      ".pt-faq summary h3{margin:0;font-size:21.8px}" +
      ".pt-faq summary::after{content:'+';position:absolute;right:6px;top:50%;transform:translateY(-50%);font-family:var(--pt-ui);font-size:26px;line-height:1;color:var(--pt-accent)}" +
      ".pt-faq details[open] summary::after{content:'\\2013'}" +
      ".pt-faq summary:focus-visible{outline:2px solid var(--pt-accent);outline-offset:2px}" +
      ".pt-faq details p{margin:0 0 20px;max-width:68ch}" +
      ".pt-faq .pt-empty{padding:24px 0}";
    document.head.appendChild(s);
  }
  function render() {
    var root = document.getElementById(ROOT_ID);
    if (!root) return;
    var cats = [];
    data.forEach(function (d) { if (cats.indexOf(d.c) < 0) cats.push(d.c); });
    if (state.cat !== "All" && cats.indexOf(state.cat) < 0) state.cat = "All";
    var q = state.q.trim().toLowerCase();

    var chips = el("div", { "class": "pt-chips", role: "group", "aria-label": "Filter by topic" });
    ["All"].concat(cats).forEach(function (c) {
      var b = el("button", { type: "button", "aria-pressed": String(state.cat === c), text: c });
      b.addEventListener("click", function () {
        state.cat = c;
        history.replaceState(history.state, "", c === "All" ? location.pathname : "#" + slug(c));
        render();
      });
      chips.appendChild(b);
    });

    var list = el("div", { "class": "pt-list" }), shown = 0;
    cats.forEach(function (c) {
      if (state.cat !== "All" && state.cat !== c) return;
      var items = data.filter(function (d) {
        return d.c === c && (!q || (d.q + " " + d.a + " " + d.c).toLowerCase().indexOf(q) > -1);
      });
      if (!items.length) return;
      list.appendChild(el("h2", { id: slug(c), text: c }));
      items.forEach(function (d) {
        var det = el("details", { id: "q-" + slug(d.q) }, [el("summary", null, [el("h3", { text: d.q })]), answerNode(d.a)]);
        if (q) det.open = true;
        list.appendChild(det);
        shown++;
      });
    });
    if (!shown) list.appendChild(el("p", { "class": "pt-empty", text: "No matching questions. Call or text us at (805) 221-5357 and we'll help." }));

    var search = root.querySelector("input[type=search]");
    if (!search) {
      root.textContent = "";
      root.appendChild(el("h1", { text: "Frequently Asked Questions" }));
      var lede = el("p", { "class": "pt-lede" });
      lede.appendChild(document.createTextNode("Can't find your answer? Call or text "));
      lede.appendChild(el("a", { href: "tel:+18052215357", text: "(805) 221-5357" }));
      lede.appendChild(document.createTextNode("."));
      root.appendChild(lede);
      search = el("input", { type: "search", placeholder: "Search questions (e.g. deposit, aftercare, walk-ins)", "aria-label": "Search FAQs" });
      search.addEventListener("input", function () {
        state.q = search.value;
        if (state.q.trim() && state.cat !== "All") { state.cat = "All"; history.replaceState(history.state, "", location.pathname); }
        render();
      });
      root.appendChild(search);
      root.appendChild(el("div", { "class": "pt-chips-slot" }));
      root.appendChild(el("div", { "class": "pt-list-slot" }));
    }
    var cs = root.querySelector(".pt-chips-slot"), ls = root.querySelector(".pt-list-slot");
    cs.textContent = ""; cs.appendChild(chips);
    ls.textContent = ""; ls.appendChild(list);
  }

  // ---------- mounting (the site is a single-page app, so keep checking) ----------
  function mount() {
    var root = document.getElementById(ROOT_ID);
    if (!onFaq()) { if (root) root.remove(); putSchema(); return; }
    putSchema();
    if (root && document.body.contains(root)) return;
    var main = document.querySelector("main"), footer = document.querySelector("footer");
    var anchor = main || footer;
    if (!anchor) return;
    css();
    root = el("section", { id: ROOT_ID, "class": "pt-faq", "aria-label": "Frequently asked questions" });
    if (main) main.parentNode.insertBefore(root, main.nextSibling); else footer.parentNode.insertBefore(root, footer);
    var h = location.hash.slice(1);
    if (h) data.forEach(function (d) { if (slug(d.c) === h) state.cat = d.c; });
    render();
    if (h.indexOf("q-") === 0) {
      var t = document.getElementById(h);
      if (t) { t.open = true; t.scrollIntoView(); }
    }
  }
  function load() {
    if (loaded || !SHEET_CSV_URL || SHEET_CSV_URL.indexOf("__") === 0) return;
    loaded = true;
    fetch(SHEET_CSV_URL, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        var fresh = rowsToFaq(parseCSV(t));
        if (fresh.length >= 5) { data = fresh; putSchema(); render(); }
      })
      .catch(function () { /* keep the backup copy */ });
  }
  function tick() { mount(); if (onFaq()) load(); }

  ["pushState", "replaceState"].forEach(function (fn) {
    var orig = history[fn];
    history[fn] = function () { var r = orig.apply(this, arguments); setTimeout(tick, 0); return r; };
  });
  window.addEventListener("popstate", tick);
  function start() {
    tick();
    observer = new MutationObserver(function () { if (onFaq() && !document.getElementById(ROOT_ID)) tick(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
