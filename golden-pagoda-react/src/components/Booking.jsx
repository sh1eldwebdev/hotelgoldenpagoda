import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { config as C } from "../data/data";
import Icon from "./Icon";

/* ---------- eZee booking-engine redirect with date carry-over ---------- */
const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

function bookingUrl(ci, co, adults) {
  const b = C.booking, u = new URL(b.url);
  if (ci) u.searchParams.set(b.checkInParam, ci);
  if (co) u.searchParams.set(b.checkOutParam, co);
  if (adults) u.searchParams.set(b.adultsParam, adults);
  return u.toString();
}

const BookingCtx = createContext(null);

/* Every "Book Now" button calls book(): it uses the dates from whichever booking
   form is currently on the page, or opens the bare booking engine if there is none. */
export function BookingProvider({ children }) {
  const getter = useRef(null);
  const book = useCallback(() => {
    const v = getter.current?.();
    window.open(bookingUrl(v?.ci, v?.co, v?.adults), "_blank", "noopener");
  }, []);
  const register = useCallback(fn => {
    getter.current = fn;
    return () => { if (getter.current === fn) getter.current = null; };
  }, []);
  const value = useMemo(() => ({ book, register }), [book, register]);
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function BookLink({ children, ...props }) {
  const { book } = useContext(BookingCtx);
  return <a href="#" {...props} onClick={e => { e.preventDefault(); book(); }}>{children}</a>;
}

/* ---------- form state shared by the booking bar and the room "Reserve" box ---------- */
export function useBookingForm() {
  const { register } = useContext(BookingCtx);
  const today = useMemo(() => new Date(), []);
  const [ci, setCi] = useState(() => iso(addDays(today, 1)));
  const [co, setCo] = useState(() => iso(addDays(today, 3)));
  const [adults, setAdults] = useState("2");
  const [error, setError] = useState("");

  const latest = useRef({ ci, co, adults });
  latest.current = { ci, co, adults };
  useEffect(() => register(() => latest.current), [register]);

  const coMin = iso(addDays(new Date(ci), 1));
  const onCi = e => {
    const v = e.target.value;
    setCi(v);
    const min = addDays(new Date(v), 1);
    if (new Date(co) <= new Date(v)) setCo(iso(min));
  };
  const nights = Math.round((new Date(co) - new Date(ci)) / 864e5);

  const onSubmit = e => {
    e.preventDefault();
    if (!ci || !co || new Date(co) <= new Date(ci)) {
      setError("Please choose a check-out date after your check-in date.");
      return;
    }
    setError("");
    window.open(bookingUrl(ci, co, adults), "_blank", "noopener");
  };

  return {
    ci, co, adults, error, nights, onSubmit,
    ciProps: { value: ci, min: iso(today), onChange: onCi, required: true },
    coProps: { value: co, min: coMin, onChange: e => setCo(e.target.value), required: true },
    adultsProps: { value: adults, onChange: e => setAdults(e.target.value) },
  };
}

const GuestOptions = () => (
  <>
    <option value="1">1 Adult</option><option value="2">2 Adults</option>
    <option value="3">3 Adults</option><option value="4">4 Adults</option>
  </>
);

/* Wide availability bar (Home + Rooms) */
export function BookingBar({ cta, children }) {
  const f = useBookingForm();
  return (
    <section className="booking" aria-label="Check availability">
      <div className="container">
        <form className="booking-card" onSubmit={f.onSubmit}>
          <div className="b-field"><label htmlFor="ci"><Icon name="cal" />Check-in</label><input id="ci" type="date" name="checkin" {...f.ciProps} /></div>
          <div className="b-field"><label htmlFor="co"><Icon name="cal" />Check-out</label><input id="co" type="date" name="checkout" {...f.coProps} /></div>
          <div className="b-field"><label htmlFor="ad"><Icon name="user" />Guests</label>
            <select id="ad" name="adults" {...f.adultsProps}><GuestOptions /></select></div>
          <button className="btn" type="submit">{cta}</button>
        </form>
        <p className="booking-error" role="alert">{f.error}</p>
        {children}
      </div>
    </section>
  );
}

/* Sticky "Reserve" box on room detail pages */
export function ReserveForm() {
  const f = useBookingForm();
  return (
    <form onSubmit={f.onSubmit}>
      <div className="b-field"><label htmlFor="rci"><Icon name="cal" />Check-in</label><input id="rci" type="date" name="checkin" {...f.ciProps} /></div>
      <div className="b-field"><label htmlFor="rco"><Icon name="cal" />Check-out</label><input id="rco" type="date" name="checkout" {...f.coProps} /></div>
      <div className="b-field"><label htmlFor="rad"><Icon name="user" />Guests</label>
        <select id="rad" name="adults" {...f.adultsProps}><GuestOptions /></select></div>
      <p className="booking-error" style={{ textAlign: "left" }}>{f.error}</p>
      <button className="btn" type="submit">Check Availability <Icon name="arrow" /></button>
      <p className="fine"><span className="nights">{f.nights > 0 ? `${f.nights} night${f.nights > 1 ? "s" : ""}` : ""}</span> · Secure booking via our reservation partner</p>
    </form>
  );
}
