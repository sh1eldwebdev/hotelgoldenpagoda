import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { P, districts, places } from "../data/data";
import PageHero from "../components/PageHero";
import Icon, { ArrowFlat } from "../components/Icon";
import { BookLink } from "../components/Booking";
import catIcon from "../components/catIcon";
import usePageMeta from "../hooks/usePageMeta";

export default function District() {
  const { slug } = useParams();
  const d = districts.find(x => x.slug === slug);
  if (!d) return <Navigate to="/explore" replace />;
  return <DistrictPage key={d.slug} d={d} />;
}

const pad2 = n => String(n).padStart(2, "0");

function DistrictPage({ d }) {
  const spots = places.filter(p => p.d === d.slug);
  const cats = [...new Set(spots.flatMap(p => p.cats))];
  const [cat, setCat] = useState("");
  const shown = spots.filter(p => !cat || p.cats.includes(cat));

  usePageMeta({
    title: `${d.name} District, ${d.region} — Places to Visit | Explore Sikkim · Hotel Golden Pagoda`,
    description: `Places to visit in ${d.name} district, ${d.region}: sightseeing, distances from M.G. Marg Gangtok, ideal times and travel tips from Hotel Golden Pagoda.`,
    path: `/explore/${d.slug}`,
  });

  return (
    <main id="main">
      <PageHero
        img={P(d.photo, 2000)} alt={`${d.name} district, Sikkim`}
        crumbs={[{ to: "/explore", label: "Explore Sikkim" }, { label: d.name }]}
        eyebrow={d.region} lead={d.intro}
      >{d.name} <em>District</em></PageHero>

      <section>
        <div className="container">
          <div className="facts-bar">
            <div><span>Headquarters</span><b>{d.hq}</b></div>
            <div><span>From our hotel</span><b>{d.distance}</b></div>
            <div><span>Altitude</span><b>{d.altitude}</b></div>
            <div><span>Best for</span><b>{d.bestFor}</b></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Places to visit</span><h2>Discover <em className="accent">{d.name}</em></h2></div>
            <Link className="link-arrow" to="/live-conditions">Check weather &amp; roads <ArrowFlat /></Link>
          </div>
          <div className="chips" style={{ margin: "0 0 60px" }}>
            <button className={`chip${cat === "" ? " active" : ""}`} onClick={() => setCat("")}>All places <span className="n">{spots.length}</span></button>
            {cats.map(c => <button key={c} className={`chip${cat === c ? " active" : ""}`} onClick={() => setCat(c)}><Icon name={catIcon[c]} />{c}</button>)}
          </div>
          <div>
            {shown.map((p, i) => (
              <article className="spot reveal in" key={p.name}>
                <div className="media zoom"><img loading="lazy" src={P(p.photo, 1200, 960)} alt={`${p.name}, ${d.name}, Sikkim`} /></div>
                <div>
                  <span className="idx">{pad2(i + 1)} / {pad2(shown.length)}</span>
                  <h2 style={{ fontSize: "clamp(2rem,3.4vw,2.8rem)", marginTop: 10 }}>{p.name}</h2>
                  <div className="cat-row">{p.cats.map(c => <span key={c}>{c}</span>)}</div>
                  <p className="lead" style={{ fontSize: "1.05rem" }}>{p.desc}</p>
                  <dl><dt>Distance</dt><dd>{p.dist}</dd><dt>Ideal time</dt><dd>{p.time}</dd><dt>District</dt><dd>{d.name}, {d.region}</dd></dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand tight">
        <div className="container">
          <div className="sec-head center" style={{ marginBottom: 34 }}><span className="eyebrow">All 6 districts</span><h2>Keep exploring Sikkim</h2></div>
          <div className="d-switch">
            {districts.map(x => (
              <Link key={x.slug} to={`/explore/${x.slug}`} className={x.slug === d.slug ? "current" : ""}>
                <img loading="lazy" src={P(x.photo, 400, 400)} alt="" />{x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img loading="lazy" src="/hotel/facade/IMG_6882.jpg" alt="" />
            <div className="row">
              <div><span className="eyebrow" style={{ color: "var(--gold-l)" }}>Start from M.G. Marg</span><h2>Make Gangtok your base camp.</h2><p>Our travel desk plans permits, cabs and day trips across all six districts.</p></div>
              <div className="actions"><BookLink className="btn btn-gold">Book Your Stay</BookLink><Link className="btn btn-light" to="/contact">Plan a Trip</Link></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
