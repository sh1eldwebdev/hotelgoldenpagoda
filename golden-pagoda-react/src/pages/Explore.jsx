import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { P, districts, places, categories, festivals, distOf } from "../data/data";
import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import Faq from "../components/Faq";
import { DistrictCards } from "../components/Cards";
import catIcon from "../components/catIcon";
import usePageMeta from "../hooks/usePageMeta";

/* Wrap case-insensitive matches of q in <mark> */
function Highlight({ text, q }) {
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function PlaceCard({ p, q }) {
  const d = distOf(p.d);
  return (
    <article className="place">
      <div className="media">
        <div className="cats">{p.cats.slice(0, 2).map(c => <span key={c}>{c}</span>)}</div>
        <img loading="lazy" src={P(p.photo, 800, 560)} alt={`${p.name}, ${d.name} district, Sikkim`} />
      </div>
      <div className="body">
        <Link className="loc" to={`/explore/${d.slug}`}><Icon name="pin" />{d.name} · {d.region}</Link>
        <h3><Highlight text={p.name} q={q} /></h3>
        <p><Highlight text={p.desc} q={q} /></p>
        <div className="facts"><span><Icon name="car" />{p.dist}</span><span><Icon name="clock" />{p.time}</span></div>
      </div>
    </article>
  );
}

/* Search box + district select + category chips + results */
function PlaceSearch() {
  const [params] = useSearchParams();
  const [input, setInput] = useState(params.get("q") || "");
  const [district, setDistrict] = useState("");
  const [cat, setCat] = useState(params.get("cat") || "");

  useEffect(() => {
    if (params.get("q") || params.get("cat")) {
      document.getElementById("places")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [params]);

  const q = input.trim().toLowerCase();
  const res = places.filter(p => (!cat || p.cats.includes(cat)) && (!district || p.d === district) &&
    (!q || (p.name + " " + p.desc + " " + p.cats.join(" ") + " " + distOf(p.d).name).toLowerCase().includes(q)));
  const count = c => places.filter(p => p.cats.includes(c)).length;
  const reset = () => { setInput(""); setDistrict(""); setCat(""); };
  const runKey = `${cat}|${district}|${q}`; // cards fade in again whenever the filter changes

  return (
    <section className="section bg-sand" id="places" style={{ scrollMarginTop: 136 }}>
      <div className="container">
        <div className="sec-head split">
          <div><span className="eyebrow">Places to Visit</span><h2>Explore across <em className="accent">all of Sikkim.</em></h2></div>
          <p className="lead">Filter by district, interest or keyword — from high-altitude lakes to quiet monastery trails.</p>
        </div>
        <div className="search-panel" style={{ marginTop: 0 }}>
          <div className="search-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input type="search" placeholder="Search places — e.g. lake, monastery, Pelling…" aria-label="Search places in Sikkim" value={input} onChange={e => setInput(e.target.value)} />
            <select aria-label="Filter by district" value={district} onChange={e => setDistrict(e.target.value)}>
              <option value="">All 6 districts</option>
              {districts.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </div>
          <div className="chips" role="group" aria-label="Filter by category">
            <button className={`chip${cat === "" ? " active" : ""}`} onClick={() => setCat("")}>All <span className="n">{places.length}</span></button>
            {categories.map(c => (
              <button key={c} className={`chip${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>
                <Icon name={catIcon[c]} />{c} <span className="n">{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="result-meta">
          <span>Showing <b style={{ color: "var(--ink)" }}>{res.length}</b> of {places.length} places
            {cat && <> in <b style={{ color: "var(--maroon)" }}>{cat}</b></>}{district && ` · ${distOf(district).name}`}</span>
          {(q || cat || district) && <button className="chip" onClick={reset}>Clear filters ✕</button>}
        </div>
        <div className="places">
          {res.length
            ? res.map(p => <PlaceCard key={`${runKey}-${p.d}-${p.name}`} p={p} q={input.trim()} />)
            : <div className="empty"><Icon name="search" /><h3>No places found</h3><p>Try a different keyword or clear the filters.</p></div>}
        </div>
      </div>
    </section>
  );
}

const SUBNAV = [
  ["districts", "6 Districts"], ["places", "Places"], ["festivals", "Festivals & Events"],
  ["getting-here", "Accommodation & Transport"], ["documents", "Documents"], ["tips", "Smart Tips"], ["faq", "FAQ"],
];

/* Sticky section nav that highlights the section currently in view */
function SubNav() {
  const [active, setActive] = useState("districts");
  const row = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" });
    SUBNAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const a = row.current?.querySelector(".active");
    if (a) row.current.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="subnav" aria-label="Guide sections">
      <div className="container" ref={row}>
        {SUBNAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>)}
      </div>
    </nav>
  );
}

const GUIDES = [
  { km: "124 km", ic: "plane", h: "By Air", items: [<><b>Bagdogra (IXB)</b> — main airport, 4–5 hrs by road.</>, <><b>Pakyong (PYG)</b> — 32 km, limited flights.</>, "Helicopter service Bagdogra–Gangtok (weather permitting)."] },
  { km: "120 km", ic: "train", h: "By Rail", items: [<><b>New Jalpaiguri (NJP)</b> — nearest major railhead.</>, "Pre-paid & shared taxis available outside the station.", "Allow 4–5 hrs to Gangtok."] },
  { km: "NH-10", ic: "car", h: "By Road", items: ["NH-10 via Sevoke, Teesta Bazaar & Rangpo.", "Shared jeeps from Siliguri SNT & Tenzing Norgay bus stand.", <>Check <Link to="/live-conditions" style={{ color: "var(--maroon)" }}>live road status</Link> in monsoon.</>] },
  { km: "Local", ic: "bus", h: "In Gangtok", items: ["M.G. Marg is pedestrian-only — explore on foot.", "Local taxis for sightseeing; day tours via registered operators.", "Ropeway from Deorali for city views."] },
];

const DOCS = [
  ["Gangtok & most of Sikkim", [["ok", "No permit"], " Photo ID"], [["req", "Restricted Area Permit"]], "RAP/ILP at Rangpo or Melli check-post, Sikkim Tourism offices, or online with an e-visa."],
  ["Tsomgo Lake & Baba Mandir", [["req", "Protected Area Permit"]], [["warn", "PAP (groups via agent)"]], "Through a registered travel agent, usually a day in advance. Our travel desk can assist."],
  ["Nathu La Pass", [["req", "Permit · select days"]], [["req", "Not permitted"]], "Registered agent, photo ID & 2 photographs. Subject to weather and army clearance."],
  ["North Sikkim (Lachung, Yumthang, Lachen, Gurudongmar)", [["req", "Protected Area Permit"]], [["warn", "PAP — Gurudongmar not permitted"]], "Registered agent with a local permitted vehicle; travel in groups."],
  ["Zuluk & Old Silk Route", [["req", "Permit from Rongli"]], [["req", "Restricted"]], "Via registered agent / Rongli SDM office, with local vehicle."],
  ["Goecha La / Dzongri trek", [["req", "Trek permit"]], [["req", "Trek permit + RAP"]], "From Yuksom with a registered trekking agency and guide."],
];
const Pills = ({ v }) => v.map((x, i) => (typeof x === "string" ? x : <span key={i} className={`pill ${x[0]}`}>{x[1]}</span>));

const TIPS = [
  ["Pack in layers", "Gangtok can be warm at noon and chilly by night; high passes are freezing year-round. Bring a warm jacket, gloves and sunglasses."],
  ["Start early", "Mountain weather clears in the morning and clouds roll in by afternoon. Leave for Tsomgo and viewpoints at dawn."],
  ["Carry cash", "ATMs and card machines are scarce in North Sikkim and on the Silk Route. Withdraw cash in Gangtok."],
  ["Acclimatise", "Ascend gradually to places above 3,500 m, drink plenty of water and avoid alcohol on high-altitude days."],
  ["Respect M.G. Marg rules", "No littering, spitting or smoking on the promenade — fines apply. Sikkim is also strict about plastic use."],
  ["Monastery etiquette", "Walk clockwise around stupas and prayer wheels, dress modestly and ask before photographing monks."],
  ["Plan for monsoon", "June–September can bring landslides. Keep buffer days and check our live roads page."],
  ["Use local taxis", "Outside vehicles are restricted in some areas; book permitted local taxis through a registered operator."],
  ["Taste Sikkim", "Try momos, thukpa, gundruk, sel roti, churpi and a cup of Temi tea — our rooftop serves them all."],
];

const STAY_TICKS = [
  "Stay on M.G. Marg to walk to restaurants, shops and taxi stands.",
  "Keep your Gangtok room when you head north — leave extra luggage with us.",
  "Book early for Oct–Dec and Mar–May peak seasons.",
];

export default function Explore() {
  usePageMeta({
    title: "Explore Sikkim — Gangtok & 6 Districts Travel Guide | Hotel Golden Pagoda",
    description: "A complete guide to Gangtok and Sikkim from M.G. Marg: places to visit across all 6 districts, festivals, permits & documents, travel tips, transport and FAQs.",
    path: "/explore",
  });
  return (
    <main id="main">
      <PageHero
        img="/westSikkimPhoto/Base-Camp.webp"
        alt="Prayer flags against snow-capped peaks in Sikkim"
        crumbs={[{ label: "Explore Sikkim" }]}
        eyebrow="The Golden Pagoda Guide"
        lead="Six districts, one small Himalayan state — from sacred lakes at 5,000 m to tea gardens and Lepcha villages. Start your journey on M.G. Marg."
      >Explore Gangtok <em>&amp; all of Sikkim.</em></PageHero>

      <SubNav />

      <section className="section" id="districts" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">All 6 Districts</span><h2>Choose your <em className="accent">corner of Sikkim.</em></h2></div>
            <p className="lead">Each district has its own landscapes, people and festivals. Tap a district for places to visit, distances and the best time to go.</p>
          </div>
          <DistrictCards />
        </div>
      </section>

      <PlaceSearch />

      <section className="section bg-ink" id="festivals" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Festivals &amp; Events</span><h2>A calendar full of <em style={{ color: "var(--gold-l)" }}>colour.</em></h2></div>
            <p className="lead" style={{ color: "rgba(255,255,255,.7)" }}>Buddhist, Hindu, Lepcha and Limboo traditions make Sikkim one of India's most festive states. Lunar dates change every year — ask our front desk for this year's dates.</p>
          </div>
          <div className="fest-wrap">
            {festivals.map((f, i) => (
              <div className={`fest reveal d${(i % 4) + 1}`} key={f.name}><span className="m">{f.m}</span><h4>{f.name}</h4><p>{f.desc}</p><span className="where"><Icon name="pin" />{f.where}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="getting-here" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Accommodation &amp; Transportation</span><h2>Getting here &amp; <em className="accent">getting around.</em></h2></div>
            <p className="lead">Gangtok has no railway station and a small airport, so most journeys end with a scenic drive along the Teesta river.</p>
          </div>
          <div className="grid g4">
            {GUIDES.map((g, i) => (
              <div className={`guide-card reveal d${i + 1}`} key={g.h}>
                <span className="km">{g.km}</span><div className="ic"><Icon name={g.ic} /></div><h4>{g.h}</h4>
                <ul>{g.items.map((it, k) => <li key={k}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: 80 }}>
            <div className="media reveal" style={{ aspectRatio: "16/11", borderRadius: "var(--r-l)" }}><img loading="lazy" src="/hotel/queen/IMG_7222.jpg" alt="Sunny guest room overlooking Gangtok at Hotel Golden Pagoda" /></div>
            <div className="reveal d2">
              <span className="eyebrow">Where to stay</span>
              <h3 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>Base yourself in Gangtok, branch out from there.</h3>
              <p>Most visitors spend 2–3 nights in Gangtok for local sightseeing, Tsomgo Lake and Nathu La, then overnight in Lachung or Lachen for North Sikkim, and Pelling or Ravangla for the west and south.</p>
              <ul className="ticks" style={{ listStyle: "none", padding: 0, margin: "20px 0 28px" }}>
                {STAY_TICKS.map(t => (
                  <li key={t} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <span style={{ width: 18, color: "var(--maroon)", flex: "none" }}><Icon name="check" /></span>{t}
                  </li>
                ))}
              </ul>
              <Link className="btn" to="/rooms">See Our Rooms</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="documents" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Documents Guidelines</span><h2>Permits &amp; papers, <em className="accent">simplified.</em></h2></div>
            <p className="lead">Parts of Sikkim border China, Nepal and Bhutan, so some areas need permits. Always carry an original photo ID and a few passport-size photographs.</p>
          </div>
          <table className="doc-table reveal">
            <thead><tr><th>Destination</th><th>Indian nationals</th><th>Foreign nationals</th><th>How to get it</th></tr></thead>
            <tbody>
              {DOCS.map(([dest, indian, foreign, how]) => (
                <tr key={dest}><td>{dest}</td><td><Pills v={indian} /></td><td><Pills v={foreign} /></td><td>{how}</td></tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: ".85rem", color: "var(--muted)", marginTop: 16 }}>Rules change periodically — please confirm the latest requirements with Sikkim Tourism or our travel desk before travelling.</p>
        </div>
      </section>

      <section className="section" id="tips" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Smart Tips</span><h2>Travel like a local</h2></div>
          <div className="tips">
            {TIPS.map(([h, p], i) => <div className={`tip reveal d${(i % 3) + 1}`} key={h}><h4>{h}</h4><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="faq" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Frequently Asked Questions</span><h2>Good to know before you go</h2></div>
          <Faq />
        </div>
      </section>
    </main>
  );
}
