/* =========================================================
   Live Disaster, Weather & Road Conditions
   Weather: Open-Meteo (free, CORS-enabled, no key).
   Rain-alert levels follow IMD 24-hr rainfall categories.
   ========================================================= */
(() => {
const H = window.HGP, I = H.icons;
const $ = (s, el = document) => el.querySelector(s);

const W = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  part: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 3v1.5M3.2 5.2l1 1M2 10h1.5M12.8 5.2l-1 1"/><path d="M5.3 11.5A3.5 3.5 0 1 1 11.6 8"/><path d="M17.5 21H9a4 4 0 1 1 .9-7.9A5 5 0 0 1 19.6 14 3.5 3.5 0 0 1 17.5 21z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M17.5 19H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 12 3.5 3.5 0 0 1 17.5 19z"/></svg>',
  fog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 14h16M3 18h14M7 22h12"/><path d="M17.5 10H8a4 4 0 0 1 9.6-2.5"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M17.5 15H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 8 3.5 3.5 0 0 1 17.5 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M17.5 14H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 7 3.5 3.5 0 0 1 17.5 14z"/><path d="M8 18h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01"/></svg>',
  storm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M17.5 14H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 7 3.5 3.5 0 0 1 17.5 14z"/><path d="M13 14l-3 4h4l-3 4"/></svg>'
};
const wmo = c => {
  if (c === 0) return ["Clear sky", W.sun];
  if (c <= 2) return ["Partly cloudy", W.part];
  if (c === 3) return ["Overcast", W.cloud];
  if (c === 45 || c === 48) return ["Fog", W.fog];
  if (c >= 51 && c <= 57) return ["Drizzle", W.rain];
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return [c >= 65 || c === 82 ? "Heavy rain" : "Rain", W.rain];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ["Snow", W.snow];
  if (c >= 95) return ["Thunderstorm", W.storm];
  return ["—", W.cloud];
};
// IMD 24-hr rainfall categories (mm)
const rainLevel = mm => mm >= 204.5 ? 3 : mm >= 115.6 ? 2 : mm >= 64.5 ? 1 : 0;
const riskChip = (mm, snow) => {
  const lv = rainLevel(mm);
  if (lv >= 2) return `<span class="risk high">Very heavy rain risk</span>`;
  if (lv === 1) return `<span class="risk mod">Heavy rain risk</span>`;
  if (snow >= 5) return `<span class="risk mod">Snowfall ${Math.round(snow)} cm</span>`;
  return `<span class="risk low">Normal</span>`;
};
const day = s => new Date(s + "T00:00").toLocaleDateString("en-IN", { weekday: "short" });

async function load() {
  const L = H.liveLocations;
  const url = "https://api.open-meteo.com/v1/forecast?" + new URLSearchParams({
    latitude: L.map(l => l.lat).join(","), longitude: L.map(l => l.lon).join(","),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum",
    timezone: "Asia/Kolkata", forecast_days: "5"
  });
  $("[data-updated]").textContent = "Fetching live data…";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    let data = await res.json();
    if (!Array.isArray(data)) data = [data];
    render(L, data);
    $("[data-updated]").textContent = "Live · updated " + new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + " IST";
  } catch (e) {
    $("[data-updated]").textContent = "Live data unavailable";
    $("[data-alerts]").innerHTML = `<div class="alert-strip">${I.info}<div><b>We couldn't reach the live weather service right now.</b><p>Please try again shortly, or check the official IMD Gangtok and SSDMA bulletins linked below.</p></div></div>`;
    $("[data-weather]").innerHTML = "";
  }
}

function render(L, data) {
  // Advisory
  const issues = [];
  data.forEach((d, i) => {
    const maxRain = Math.max(...d.daily.precipitation_sum.slice(0, 3));
    const maxSnow = Math.max(...d.daily.snowfall_sum.slice(0, 3));
    const lv = rainLevel(maxRain);
    if (lv) issues.push({ lv: lv + 1, t: `${["", "Heavy", "Very heavy", "Extremely heavy"][lv]} rainfall (${Math.round(maxRain)} mm) forecast at ${L[i].name}`, s: "Landslide and road-block risk — keep buffer time and check official bulletins." });
    if (maxSnow >= 5) issues.push({ lv: 1, t: `Snowfall of ~${Math.round(maxSnow)} cm forecast at ${L[i].name}`, s: "High-altitude roads and permits may be suspended; carry warm gear and confirm with your operator." });
    if (d.current.weather_code >= 95) issues.push({ lv: 2, t: `Thunderstorm activity now at ${L[i].name}`, s: "Avoid exposed ridges and river banks until it passes." });
  });
  issues.sort((a, b) => b.lv - a.lv);
  const cls = ["green", "", "orange", "red", "red"];
  $("[data-alerts]").innerHTML = issues.length
    ? issues.slice(0, 4).map(x => `<div class="alert-strip ${cls[x.lv]}">${I.alert}<div><b>${x.t}</b><p>${x.s}</p></div></div>`).join("")
    : `<div class="alert-strip green">${I.check}<div><b>No significant weather risk forecast across Sikkim for the next 72 hours.</b><p>Conditions look favourable for sightseeing. Official alerts from IMD and SSDMA always take precedence — see links below.</p></div></div>`;
  $("[data-alerts]").insertAdjacentHTML("beforeend", `<p style="font-size:.8rem;color:var(--muted);margin:-14px 0 0">Automated advisory based on forecast rainfall (IMD categories) and snowfall. Not an official warning.</p>`);

  // Cards
  $("[data-weather]").innerHTML = data.map((d, i) => {
    const l = L[i], c = d.current, [label, icon] = wmo(c.weather_code), dl = d.daily;
    const rainToday = dl.precipitation_sum[0], snowToday = dl.snowfall_sum[0];
    const fc = l.feature ? `<div class="forecast">${dl.time.map((t, k) => `<div><b>${k ? day(t) : "Today"}</b>${wmo(dl.weather_code[k])[1]}<span>${Math.round(dl.temperature_2m_max[k])}° / ${Math.round(dl.temperature_2m_min[k])}°</span></div>`).join("")}</div>` : "";
    return `<article class="wx ${l.feature ? "feature" : ""}">
      <div class="top-row"><div><h4>${l.name}</h4><span class="sub">${l.sub}</span></div><span class="wico">${icon}</span></div>
      <div class="temp">${Math.round(c.temperature_2m)}°</div>
      <div class="cond">${label} · feels ${Math.round(c.apparent_temperature)}°</div>
      ${riskChip(rainToday, snowToday)}
      <div class="mini">
        <div><span>Hi / Lo</span><b>${Math.round(dl.temperature_2m_max[0])}° / ${Math.round(dl.temperature_2m_min[0])}°</b></div>
        <div><span>Rain</span><b>${rainToday.toFixed(1)} mm</b></div>
        <div><span>Wind</span><b>${Math.round(c.wind_speed_10m)} km/h</b></div>
      </div>${fc}
    </article>`;
  }).join("");
}

function renderRoads() {
  const R = H.roads, lab = { open: "Open", caution: "Caution", closed: "Closed" };
  $("[data-road-updated]").textContent = R.updated;
  $("[data-roads]").innerHTML = R.list.map(r => `<tr><td><b>${r.route}</b></td><td>${r.via}</td><td><span class="st ${r.status}">${lab[r.status]}</span></td><td>${r.note}</td></tr>`).join("");
}

renderRoads();
load();
$("[data-refresh]").addEventListener("click", load);
setInterval(load, 15 * 60 * 1000);
})();
