import { useRef } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import BadgeCircle from "../components/BadgeCircle";
import Icon, { ArrowFlat } from "../components/Icon";
import Count from "../components/Count";
import Testimonials from "../components/Testimonials";
import { BookingBar, BookLink } from "../components/Booking";
import { RoomCards, DistrictCards } from "../components/Cards";
import { config as C } from "../data/data";
import usePageMeta from "../hooks/usePageMeta";
import useParallax from "../hooks/useParallax";

const OG_IMAGE = "/hotel/facade/IMG_6882.jpg";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Golden Pagoda",
  description: "Boutique hotel located on M.G. Marg in the heart of Gangtok, Sikkim.",
  url: "https://www.hotelgoldenpagoda.com/",
  telephone: C.phone,
  email: C.email,
  address: { "@type": "PostalAddress", streetAddress: "M.G. Marg", addressLocality: "Gangtok", addressRegion: "Sikkim", postalCode: "737101", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: 27.3289, longitude: 88.6122 },
  checkinTime: "12:00", checkoutTime: "11:00",
  amenityFeature: ["Free Wi-Fi", "Room service", "All-day dining restaurant", "Rooftop restaurant & bar", "24-hour front desk"]
    .map(name => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};
const OG = { title: "Hotel Golden Pagoda — On M.G. Marg, Gangtok", description: "Stay in the heart of Gangtok, steps from M.G. Marg.", image: OG_IMAGE };

const AMENITIES = [
  ["service", "Room Service", "Hot meals and Sikkimese tea brought to your door, round the clock."],
  ["dining", "All-Day Dining", "Indian, Sikkimese, Tibetan and continental favourites from breakfast to dinner."],
  ["rooftop", "Rooftop Restaurant & Bar", "Sundowners and dinner with views over Gangtok's twinkling ridges."],
  ["wifi", "Free Wi-Fi", "Complimentary high-speed internet in every room and public area."],
  ["desk", "Travel Desk", "Permits, taxis and sightseeing for Tsomgo, Nathu La & North Sikkim."],
  ["heater", "Heated Comfort", "Room heaters, thick duvets and hot water for cosy winter nights."],
  ["power", "Power Backup", "Uninterrupted power so your stay never skips a beat."],
  ["laundry", "Laundry & Porter", "Same-day laundry and luggage help along the pedestrian promenade."],
];

export default function Home() {
  usePageMeta({
    title: "Hotel Golden Pagoda | Hotel on MG Marg, Gangtok, Sikkim",
    description: "Hotel Golden Pagoda — a boutique hotel right on M.G. Marg, Gangtok. Comfortable rooms, rooftop restaurant & bar, all-day dining and free Wi-Fi. Book direct for the best rates.",
    keywords: "hotel on MG Marg Gangtok, hotel near MG Marg, hotel in Gangtok, Sikkim hotel, Golden Pagoda Gangtok",
    path: "/", og: OG, jsonLd: JSON_LD,
  });
  const parallax = useRef(null);
  useParallax(parallax);

  return (
    <main id="main">
      <Hero />

      <BookingBar cta="Book Now">
        <div className="booking-note">
          <span><Icon name="shield" />Best rate when you book direct</span>
          <span><Icon name="tag" />No booking fees</span>
          <span><Icon name="clock" />Instant confirmation</span>
        </div>
      </BookingBar>

      {/* ===== INTRO ===== */}
      <section className="section">
        <div className="container split">
          <div className="collage reveal">
            <div className="media main"><img loading="lazy" src="/hotel/king/IMG_7059.jpg" alt="King guest room at Hotel Golden Pagoda" /></div>
            <div className="media sub"><img loading="lazy" src="/eastSikkimPhoto/mg-marg.jpg" alt="M.G. Marg pedestrian promenade in Gangtok" /></div>
            <BadgeCircle text="ON M.G. MARG · GANGTOK · SIKKIM ·" />
          </div>
          <div className="reveal d2">
            <span className="eyebrow">Our Story</span>
            <h2>The address everyone in Gangtok <em className="accent">already knows.</em></h2>
            <p className="lead">Hotel Golden Pagoda sits on M.G. Marg — Gangtok's beloved, pedestrian-only boulevard. Step out for coffee, souvenirs and evening strolls; step back in to calm rooms, unhurried service and the flavours of Sikkim.</p>
            <p>We are a family-run hotel built on old-fashioned Himalayan hospitality: we remember your name, arrange your permits and point you to the momo stall the locals love.</p>
            <div className="stats">
              <div className="stat"><b>On</b><span>M.G. Marg itself</span></div>
              <div className="stat"><Count end={4} /><span>room categories</span></div>
              <div className="stat"><Count end={24} suffix="/7" /><span>front desk</span></div>
            </div>
            <p style={{ marginTop: 30 }}><Link className="link-arrow" to="/about">Discover our story <ArrowFlat /></Link></p>
          </div>
        </div>
      </section>

      {/* ===== AMENITIES ===== */}
      <section className="section bg-sand" id="amenities">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Amenities</span><h2>Everything you need,<br /><em className="accent">nothing you don't.</em></h2></div>
            <p className="lead">Thoughtful comforts designed for mountain travellers — from a hot cup of tea on arrival to a rooftop table at sunset.</p>
          </div>
          <div className="amenities reveal">
            {AMENITIES.map(([ic, h, p]) => (
              <div className="amenity" key={h}><div className="ic"><Icon name={ic} /></div><h4>{h}</h4><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROOMS PREVIEW ===== */}
      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Rooms &amp; Suites</span><h2>Rest well, <em className="accent">wake inspired.</em></h2></div>
            <Link className="btn btn-ghost" to="/rooms">View All Rooms</Link>
          </div>
          <div className="grid g2"><RoomCards /></div>
        </div>
      </section>

      {/* ===== DINING FEATURE ===== */}
      <section className="feature-band">
        <img ref={parallax} loading="lazy" src="/eastSikkimPhoto/Thambi-Viewpoint.webp" alt="Panoramic mountain ridges across Sikkim" />
        <div className="container">
          <div className="reveal">
            <span className="eyebrow">Rooftop Restaurant &amp; Bar</span>
            <h2>Dinner with a view of the <em style={{ color: "var(--gold-l)" }}>whole of Gangtok.</em></h2>
            <p>From steaming thukpa and hand-folded momos to tandoor classics and continental plates — paired with local brews and the city lights beneath you.</p>
            <div className="hours">
              <div><b>7 – 10:30 am</b><span>Breakfast</span></div>
              <div><b>12 – 3 pm</b><span>Lunch</span></div>
              <div><b>7 – 10:30 pm</b><span>Dinner &amp; Bar</span></div>
            </div>
            <Link className="btn btn-gold" to="/contact">Reserve a Table</Link>
          </div>
        </div>
      </section>

      {/* ===== EXPLORE TEASER ===== */}
      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Explore Sikkim</span><h2>Six districts.<br /><em className="accent">Endless stories.</em></h2></div>
            <p className="lead">Monasteries, glacial lakes, tea gardens and the Old Silk Route — our guide to every corner of Sikkim begins at your hotel door.</p>
          </div>
          <DistrictCards />
          <div className="center" style={{ marginTop: 50 }}><Link className="btn" to="/explore">Open the Sikkim Guide <ArrowFlat /></Link></div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section bg-ink">
        <div className="container narrow center" style={{ maxWidth: 1000 }}>
          <span className="eyebrow">Guest Stories</span>
          <h2 style={{ marginBottom: 50 }}>Words from our guests</h2>
          {/* Placeholder reviews: replace with genuine guest reviews supplied by the hotel (src/data/data.js) */}
          <Testimonials />
          {/* Placeholder ratings: update with the hotel's current published scores */}
          <div className="rating-row">
            <div><Count end={4.6} suffix="/5" /><span>Google Reviews</span></div>
            <div><Count end={4.5} suffix="/5" /><span>Tripadvisor</span></div>
            <div><Count end={8.7} suffix="/10" /><span>Booking.com</span></div>
          </div>
        </div>
      </section>

      {/* ===== LIVE CONDITIONS TEASER + CTA ===== */}
      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img loading="lazy" src="/eastSikkimPhoto/nathula-pass.jpg" alt="" />
            <div className="row">
              <div>
                <span className="eyebrow" style={{ color: "var(--gold-l)" }}>Plan with confidence</span>
                <h2>Check live weather &amp; road conditions before you travel.</h2>
                <p>Real-time forecasts for Gangtok, Tsomgo, Nathu La and North Sikkim — plus official disaster alerts and road updates.</p>
              </div>
              <div className="actions"><Link className="btn btn-gold" to="/live-conditions">Live Conditions</Link><BookLink className="btn btn-light">Book Your Stay</BookLink></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
