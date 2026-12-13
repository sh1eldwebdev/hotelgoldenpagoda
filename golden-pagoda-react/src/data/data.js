/* =========================================================
   Hotel Golden Pagoda — site content & configuration
   Edit this file to update rooms, places, contact details
   and the eZee booking engine link.
   ========================================================= */


/* ---- Site-wide configuration (client inputs) ---- */
export const config = {
  name: "Hotel Golden Pagoda",
  phone: "+91 94340 12093",
  phoneHref: "+919434012093",
  landline: "03592 206928",
  landlineHref: "+913592206928",
  whatsapp: "919434012093",
  email: "goldenpagoda@rediffmail.com",
  address: "M.G. Marg, Gangtok, Sikkim 737101, India",
  mapQuery: "Hotel Golden Pagoda, MG Marg, Gangtok, Sikkim",
  /* eZee PMS booking engine — replace with the hotel's live URL.
     Parameter names are set here so dates carry over to eZee. */
  booking: {
    url: "https://live.ipms247.com/booking/book-rooms-hotelgoldenpagoda",
    checkInParam: "arrival",
    checkOutParam: "departure",
    adultsParam: "adults"
  },
  socials: { instagram: "#", facebook: "#", tripadvisor: "#", google: "#" }
};

/* ---- Local photography assets ---- */
export const img = src => src;

export const photos = {
  // Districts
  gangtokDist: "/eastSikkimPhoto/Do-Drul-Chorten.png",
  manganDist: "/northSikkimPhoto/thangu-valley.webp",
  namchiDist: "/southSikkimPhoto/ravangla-buddha-park.jpg",
  gyalshingDist: "/westSikkimPhoto/Pelling.jpg",
  pakyongDist: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  sorengDist: "/westSikkimPhoto/Soreng.jpg",

  // East Sikkim / Gangtok & Pakyong places
  mgMarg: "/eastSikkimPhoto/mg-marg.jpg",
  rumtek: "/eastSikkimPhoto/rumtek-monastery.jpg",
  enchey: "/eastSikkimPhoto/Enchey-Monastery.png",
  tsomgo: "/eastSikkimPhoto/tsomgo-lake.jpg",
  nathula: "/eastSikkimPhoto/nathula-pass.jpg",
  tibetology: "/eastSikkimPhoto/Tibetology-Institute.jpg",
  zooEast: "/eastSikkimPhoto/Fambong-Lho-Sanctuary.jpg",
  tashiView: "/eastSikkimPhoto/tashi-view-point.jpg",
  banjhakri: "/eastSikkimPhoto/banjhakiri-falls.jpg",
  zuluk: "/eastSikkimPhoto/Zuluk.png",
  thambi: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  gnathang: "/eastSikkimPhoto/Gnathang-Valley.jpg",
  aritar: "/eastSikkimPhoto/aritar-lake.png",
  pakyongView: "/eastSikkimPhoto/Pastanga.jpg",
  rolep: "/eastSikkimPhoto/Rolep-Village.jpg",

  // North Sikkim / Mangan places
  yumthang: "/northSikkimPhoto/yumthang-valley.jpg",
  gurudongmar: "/northSikkimPhoto/gurudongmar-lake.jpg",
  lachung: "/northSikkimPhoto/Lachung-Monastery.jpg",
  zeroPoint: "/northSikkimPhoto/zero-point.jpg",
  dzongu: "/northSikkimPhoto/Dzonggu-Valley.webp",
  sevenSisters: "/northSikkimPhoto/Seven-Sisters.webp",
  shingba: "/northSikkimPhoto/Shingba-Sanctuary.jpg",

  // South Sikkim / Namchi places
  charDham: "/southSikkimPhoto/char-dham.jpg",
  samdruptse: "/southSikkimPhoto/Samdruptse-Hill.webp",
  temi: "/southSikkimPhoto/temi-tarku.jpg",
  buddhaPark: "/southSikkimPhoto/ravangla-buddha-park.jpg",
  tendong: "/southSikkimPhoto/Tendong-Hill.avif",
  maenam: "/southSikkimPhoto/Maenam-Hill.jpg",

  // West Sikkim / Gyalshing & Soreng places
  pemayangtse: "/westSikkimPhoto/pemayangtse-monastery.jpg",
  rabdentse: "/westSikkimPhoto/rabdentse-ruins.jpg",
  pelling: "/westSikkimPhoto/Darap-Village.webp",
  pellingSkywalk: "/westSikkimPhoto/Pelling.jpg",
  khecheopalri: "/westSikkimPhoto/khecheopalri-lake.jpg",
  yuksom: "/westSikkimPhoto/yuksom.jpg",
  kanchenjungaFalls: "/westSikkimPhoto/Kanchenjunga-Falls.jpg",
  barsey: "/westSikkimPhoto/Varsey-Sanctuary.webp",
  hilley: "/westSikkimPhoto/Singalila-Park.jpg",
  okhrey: "/westSikkimPhoto/Rinchenpong.avif",
  daramdin: "/westSikkimPhoto/Chakung-Temple.jpg",
  sorengTown: "/westSikkimPhoto/Soreng.jpg",
  sombaria: "/westSikkimPhoto/Kaluk.jpg"
};

/* ---- Rooms (4 categories) ---- */
export const rooms = [
  {
    slug: "king-large",
    name: "King Large Room",
    tag: "Most Spacious",
    short: "Generously proportioned interiors with parquet floors, a lounge seating corner and wide curtained windows just above M.G. Marg.",
    long: "Our King Large Rooms offer the most floor space in the house — pairing warm parquet wood flooring and handcrafted detailing with a dedicated seating corner, coffee table, tea kettle station and modern glass-enclosed shower bathroom. Ideal for couples and families wanting extra room to relax after exploring Sikkim.",
    size: "Spacious", bed: "King Bed", guests: "2 Adults + 1 Child", view: "City / Promenade",
    photos: [
      "/hotel/king-large/IMG_4827.jpg",
      "/hotel/king-large/IMG_4832.jpg",
      "/hotel/king-large/IMG_4840.jpg",
      "/hotel/king-large/IMG_4841.jpg",
      "/hotel/king-large/IMG_7044.jpg",
      "/hotel/king-large/IMG_7208.jpg"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "bath", "safe", "towel", "phone", "service", "sofa"],
    facilities: ["Lounge seating corner", "Parquet wooden flooring", "Glass-enclosed hot-water shower", "Tea & coffee kettle station", "Daily housekeeping & 24-hr room service", "Luggage rack & full wardrobe"]
  },
  {
    slug: "king",
    name: "King Room",
    tag: "Most Booked",
    short: "Warm wooden wainscoting, a sunlit lattice-window armchair corner and a plush king bed for restful mountain nights.",
    long: "Designed around rich timber accents and soft natural light, our King Rooms feature a comfortable king bed, an inviting window-side lounge chair with coffee table, wardrobe storage and a crisp en-suite bathroom with hot-water geyser and glass shower enclosure.",
    size: "Generous", bed: "King Bed", guests: "2 Adults + 1 Child", view: "City / Hills",
    photos: [
      "/hotel/king/IMG_7059.jpg",
      "/hotel/king/IMG_7078.jpg",
      "/hotel/king/IMG_7067.jpg",
      "/hotel/king/IMG_7087.jpg",
      "/hotel/king/IMG_6992.jpg",
      "/hotel/king/IMG_6995.jpg"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "bath", "safe", "towel", "phone", "service"],
    facilities: ["Window-side armchair & table", "Parquet wooden flooring", "Tea & coffee kettle station", "Glass-enclosed hot-water shower", "Daily housekeeping & 24-hr room service", "Room heater in winter"]
  },
  {
    slug: "queen",
    name: "Queen Room",
    tag: "Bright & Airy",
    short: "Sun-filled corners with wooden ceiling beams, a cosy café-table nook and windows looking out over Gangtok's rooftops.",
    long: "Our Queen Rooms combine bright Himalayan daylight with warm timber beams and tailored furnishings. Enjoy morning tea at your window-side café table overlooking Gangtok's hillside architecture before stepping down to M.G. Marg.",
    size: "Classic", bed: "Queen Bed", guests: "2 Adults", view: "Town / Rooftops",
    photos: [
      "/hotel/queen/IMG_7029.jpg",
      "/hotel/queen/IMG_7222.jpg",
      "/hotel/queen/IMG_7215.jpg",
      "/hotel/queen/IMG_7224.jpg",
      "/hotel/queen/IMG_7208.jpg"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "shower", "safe", "towel", "phone", "service"],
    facilities: ["Hillside & rooftop window views", "Window-side table & seating", "Tea & coffee kettle station", "Hot & cold running water", "Daily housekeeping & 24-hr room service", "Room heater in winter"]
  },
  {
    slug: "standard",
    name: "Standard Room",
    tag: "Cosy Stay",
    short: "Warm timber-paneled charm, bright morning sun and every essential comfort right at the heart of M.G. Marg.",
    long: "Compact, sunlit and thoughtfully laid out, our Standard Rooms are ideal for solo travellers and couples who spend their days out in Gangtok and Sikkim. Features warm timber-paneled walls, a window seating nook, dressing mirror and a fresh modern shower room.",
    size: "Cosy", bed: "Double Bed", guests: "2 Adults", view: "City / Courtyard",
    photos: [
      "/hotel/standard/IMG_7154.jpg",
      "/hotel/standard/IMG_7180.jpg",
      "/hotel/standard/IMG_7167.jpg",
      "/hotel/standard/IMG_7177.jpg",
      "/hotel/standard/IMG_7158.jpg",
      "/hotel/standard/IMG_7164.jpg"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "shower", "towel", "phone", "service"],
    facilities: ["Timber-paneled headboard", "Dressing mirror & window table", "Glass-partition hot-water shower", "Daily housekeeping", "24-hour room service", "Room heater in winter"]
  }
];

export const amenityLabels = {
  wifi: "Free high-speed Wi-Fi", tv: "Smart LED TV", kettle: "Tea & coffee maker", heater: "Room heater",
  shower: "Hot-water shower", bath: "Premium bathroom", safe: "In-room safe", towel: "Fresh linen & towels",
  phone: "Intercom", service: "24-hr room service", minibar: "Minibar", view: "Mountain views",
  sofa: "Living lounge", robe: "Bathrobes & slippers", desk: "Work desk"
};

/* ---- Explore Sikkim: 6 districts ---- */
export const categories = ["Spiritual", "Heritage", "Wildlife", "Nature", "Alpine", "Adventure", "Village", "Town"];

export const districts = [
  {
    slug: "gangtok", name: "Gangtok", region: "East Sikkim", hq: "Gangtok",
    photo: "gangtokDist", distance: "You're here", altitude: "1,650 m", bestFor: "Monasteries, lakes, city life",
    intro: "Sikkim's capital is a ridge-top city of monasteries, viewpoints and lively bazaars — with the high-altitude lakes and passes of the Indo-China border only a few hours' drive away. M.G. Marg, where our hotel stands, is its beating heart."
  },
  {
    slug: "mangan", name: "Mangan", region: "North Sikkim", hq: "Mangan",
    photo: "manganDist", distance: "≈ 65 km", altitude: "956 – 5,430 m", bestFor: "Snow, glacial lakes, valleys",
    intro: "The wild north — home to the Lepcha heartland of Dzongu, the rhododendron-filled Yumthang Valley and the sacred, high-altitude Gurudongmar Lake. Travel here is by permit with registered local operators."
  },
  {
    slug: "namchi", name: "Namchi", region: "South Sikkim", hq: "Namchi",
    photo: "namchiDist", distance: "≈ 78 km", altitude: "1,315 m", bestFor: "Pilgrim sites, tea gardens",
    intro: "Sikkim's sunny south is a land of giant statues, sweeping views and the state's only tea estate at Temi. Easy roads and pleasant weather make it a perfect two-day loop from Gangtok."
  },
  {
    slug: "gyalshing", name: "Gyalshing", region: "West Sikkim", hq: "Gyalshing",
    photo: "gyalshingDist", distance: "≈ 115 km", altitude: "1,500 – 2,100 m", bestFor: "Kangchenjunga views, history",
    intro: "The cradle of Sikkim's history — Yuksom saw the coronation of the first Chogyal in 1642. Today Pelling offers some of the finest close-up views of Kangchenjunga anywhere."
  },
  {
    slug: "pakyong", name: "Pakyong", region: "East Sikkim", hq: "Pakyong",
    photo: "pakyongDist", distance: "≈ 32 km", altitude: "1,400 – 4,000 m", bestFor: "Old Silk Route, airport",
    intro: "Home to Sikkim's greenfield airport and the legendary zig-zag roads of the Old Silk Route through Zuluk and Gnathang — one of the most dramatic mountain drives in India."
  },
  {
    slug: "soreng", name: "Soreng", region: "West Sikkim", hq: "Soreng",
    photo: "sorengDist", distance: "≈ 120 km", altitude: "1,200 – 4,100 m", bestFor: "Rhododendrons, quiet villages",
    intro: "Sikkim's newest district is its gentlest — forested ridges, homestay villages and the rhododendron sanctuary of Barsey, ablaze with colour every spring."
  }
];

/* ---- Places to visit ---- */
export const places = [
  // Gangtok
  { d: "gangtok", name: "M.G. Marg", cats: ["Town", "Heritage"], photo: "mgMarg", time: "Evenings", dist: "0 km — at our doorstep",
    desc: "Gangtok's pedestrian-only promenade — litter-free, smoke-free and lined with cafés, boutiques and benches. Our hotel sits right on it." },
  { d: "gangtok", name: "Rumtek Monastery", cats: ["Spiritual", "Heritage"], photo: "rumtek", time: "Morning", dist: "≈ 24 km",
    desc: "Seat of the Karmapa and one of the largest monasteries in Sikkim, with a golden stupa and a richly painted assembly hall." },
  { d: "gangtok", name: "Enchey Monastery", cats: ["Spiritual"], photo: "enchey", time: "Morning", dist: "≈ 3 km",
    desc: "A 200-year-old Nyingma monastery among pines above the city, famous for its masked Chaam dances in winter." },
  { d: "gangtok", name: "Tsomgo (Changu) Lake", cats: ["Alpine", "Nature"], photo: "tsomgo", time: "Full day", dist: "≈ 38 km · 3,753 m",
    desc: "A sacred glacial lake that freezes in winter and mirrors the peaks in summer. Permit required; ideal with Baba Mandir." },
  { d: "gangtok", name: "Nathu La Pass", cats: ["Alpine", "Heritage", "Adventure"], photo: "nathula", time: "Full day", dist: "≈ 54 km · 4,310 m",
    desc: "A historic Silk Route pass on the India–China border. Open to Indian nationals on select days with a permit." },
  { d: "gangtok", name: "Namgyal Institute of Tibetology", cats: ["Heritage", "Spiritual"], photo: "tibetology", time: "2 hrs", dist: "≈ 3 km",
    desc: "A world-renowned museum and library of Buddhist iconography, rare manuscripts and thangka paintings." },
  { d: "gangtok", name: "Himalayan Zoological Park", cats: ["Wildlife", "Nature"], photo: "zooEast", time: "Half day", dist: "≈ 4 km",
    desc: "Spread across Bulbuley hill, home to red pandas, snow leopards and Himalayan black bears in near-natural enclosures." },
  { d: "gangtok", name: "Tashi View Point", cats: ["Nature"], photo: "tashiView", time: "Sunrise", dist: "≈ 8 km",
    desc: "The best spot near the city for a clear-weather sunrise over Kangchenjunga and Siniolchu." },
  { d: "gangtok", name: "Banjhakri Falls", cats: ["Nature"], photo: "banjhakri", time: "2 hrs", dist: "≈ 7 km",
    desc: "A landscaped park and waterfall celebrating the shamanic traditions of Sikkim — great with children." },

  // Mangan
  { d: "mangan", name: "Yumthang Valley", cats: ["Alpine", "Nature"], photo: "yumthang", time: "2 days", dist: "≈ 140 km · 3,564 m",
    desc: "The 'Valley of Flowers' — meadows of primula and rhododendron in spring, snowfields in winter, with hot springs by the river." },
  { d: "mangan", name: "Gurudongmar Lake", cats: ["Alpine", "Spiritual"], photo: "gurudongmar", time: "2–3 days", dist: "≈ 190 km · 5,430 m",
    desc: "One of the highest lakes in the world, sacred to Buddhists, Sikhs and Hindus alike. Indian nationals only, with permit." },
  { d: "mangan", name: "Lachung", cats: ["Village", "Alpine"], photo: "lachung", time: "Overnight", dist: "≈ 118 km",
    desc: "A picture-book mountain village of wooden houses, apple orchards and a self-governing Dzumsa council." },
  { d: "mangan", name: "Zero Point (Yumesamdong)", cats: ["Alpine", "Adventure"], photo: "zeroPoint", time: "Half day", dist: "≈ 165 km · 4,700 m",
    desc: "Where the road ends among snow and ice — a true taste of the high Himalaya beyond Yumthang." },
  { d: "mangan", name: "Dzongu", cats: ["Village", "Heritage", "Nature"], photo: "dzongu", time: "2 days", dist: "≈ 70 km",
    desc: "The protected Lepcha reserve — homestays, cardamom fields, hot springs and an intimate look at Sikkim's oldest community." },
  { d: "mangan", name: "Seven Sisters Waterfall", cats: ["Nature"], photo: "sevenSisters", time: "Stop-over", dist: "≈ 32 km",
    desc: "A seven-tiered cascade on the North Sikkim Highway, at its most dramatic during the monsoon." },
  { d: "mangan", name: "Shingba Rhododendron Sanctuary", cats: ["Wildlife", "Nature"], photo: "shingba", time: "2 hrs", dist: "≈ 130 km",
    desc: "Home to dozens of rhododendron species near Yumthang — a riot of colour in April and May." },

  // Namchi
  { d: "namchi", name: "Char Dham (Siddhesvara Dham)", cats: ["Spiritual"], photo: "charDham", time: "Half day", dist: "≈ 78 km",
    desc: "A hilltop pilgrimage complex with replicas of India's four sacred dhams and a towering statue of Lord Shiva." },
  { d: "namchi", name: "Samdruptse", cats: ["Spiritual", "Heritage"], photo: "samdruptse", time: "2 hrs", dist: "≈ 80 km",
    desc: "A giant statue of Guru Padmasambhava on the 'wish-fulfilling hill', watching over the valleys of the south." },
  { d: "namchi", name: "Temi Tea Garden", cats: ["Nature", "Village"], photo: "temi", time: "Half day", dist: "≈ 60 km",
    desc: "Sikkim's only tea estate — emerald slopes producing some of India's finest organic tea. Taste a fresh brew on site." },
  { d: "namchi", name: "Buddha Park, Ravangla", cats: ["Spiritual", "Town"], photo: "buddhaPark", time: "Half day", dist: "≈ 65 km",
    desc: "Tathagata Tsal — a magnificent Buddha statue set amid manicured gardens with views to the snowy north." },
  { d: "namchi", name: "Tendong Hill", cats: ["Adventure", "Nature", "Heritage"], photo: "tendong", time: "Full day", dist: "≈ 70 km",
    desc: "A sacred Lepcha hill with a rewarding forest hike to a summit tower and 360° Himalayan panorama." },
  { d: "namchi", name: "Maenam Wildlife Sanctuary", cats: ["Wildlife", "Adventure"], photo: "maenam", time: "Full day", dist: "≈ 70 km",
    desc: "Dense oak and rhododendron forest home to red pandas, barking deer and over 200 bird species." },

  // Gyalshing
  { d: "gyalshing", name: "Pemayangtse Monastery", cats: ["Spiritual", "Heritage"], photo: "pemayangtse", time: "2 hrs", dist: "≈ 112 km",
    desc: "One of Sikkim's oldest and most important monasteries, with an extraordinary seven-tiered wooden model of Guru Rinpoche's heaven." },
  { d: "gyalshing", name: "Rabdentse Ruins", cats: ["Heritage"], photo: "rabdentse", time: "2 hrs", dist: "≈ 110 km",
    desc: "The atmospheric remains of Sikkim's second royal capital, reached by a gentle forest walk." },
  { d: "gyalshing", name: "Pelling", cats: ["Town", "Nature"], photo: "pelling", time: "Overnight", dist: "≈ 115 km",
    desc: "A small hill town with front-row views of Kangchenjunga — especially magical at sunrise." },
  { d: "gyalshing", name: "Pelling Skywalk", cats: ["Adventure"], photo: "pellingSkywalk", time: "1 hr", dist: "≈ 116 km",
    desc: "India's first glass skywalk, leading to a towering Chenrezig statue at Sanga Choeling." },
  { d: "gyalshing", name: "Khecheopalri Lake", cats: ["Spiritual", "Nature"], photo: "khecheopalri", time: "Half day", dist: "≈ 140 km",
    desc: "The 'wish-fulfilling lake', sacred to Buddhists and Hindus — locals say not a leaf is allowed to rest on its surface." },
  { d: "gyalshing", name: "Yuksom", cats: ["Heritage", "Village", "Adventure"], photo: "yuksom", time: "Overnight", dist: "≈ 140 km",
    desc: "Sikkim's first capital, home to the Norbugang coronation throne and the starting point of the Goecha La trek." },
  { d: "gyalshing", name: "Kanchenjunga Falls", cats: ["Nature"], photo: "kanchenjungaFalls", time: "1 hr", dist: "≈ 125 km",
    desc: "A powerful, glacier-fed waterfall on the Pelling–Yuksom road." },

  // Pakyong
  { d: "pakyong", name: "Zuluk & the Old Silk Route", cats: ["Adventure", "Heritage", "Alpine"], photo: "zuluk", time: "2 days", dist: "≈ 90 km · 2,850 m",
    desc: "The famed 32 hair-pin bends of an ancient trade route between Tibet and Bengal — a photographer's and biker's dream. Permit required." },
  { d: "pakyong", name: "Thambi View Point", cats: ["Alpine", "Nature"], photo: "thambi", time: "Sunrise", dist: "≈ 100 km",
    desc: "The best place to see the Zuluk zig-zags laid out below with Kangchenjunga on the horizon." },
  { d: "pakyong", name: "Gnathang Valley", cats: ["Alpine"], photo: "gnathang", time: "Half day", dist: "≈ 110 km · 4,000 m",
    desc: "A high-altitude plateau that turns pure white in winter and green-gold in summer." },
  { d: "pakyong", name: "Aritar Lake (Lampokhari)", cats: ["Nature", "Village"], photo: "aritar", time: "Half day", dist: "≈ 65 km",
    desc: "A tranquil, boot-shaped lake ringed by forest, with boating and a peaceful village nearby." },
  { d: "pakyong", name: "Pakyong Airport Viewpoint", cats: ["Town"], photo: "pakyongView", time: "1 hr", dist: "≈ 32 km",
    desc: "One of India's highest airports, built on a mountain ridge — a striking feat of engineering." },
  { d: "pakyong", name: "Rolep Village", cats: ["Village", "Nature"], photo: "rolep", time: "Overnight", dist: "≈ 55 km",
    desc: "A riverside village known for homestays, the Rangpo river and quiet forest walks." },

  // Soreng
  { d: "soreng", name: "Barsey Rhododendron Sanctuary", cats: ["Wildlife", "Nature", "Adventure"], photo: "barsey", time: "Full day", dist: "≈ 135 km",
    desc: "A gentle 4 km forest trail from Hilley into a sanctuary blazing with rhododendrons each spring." },
  { d: "soreng", name: "Hilley", cats: ["Village", "Nature"], photo: "hilley", time: "Overnight", dist: "≈ 130 km",
    desc: "The quiet trailhead village for Barsey, with forest lodges and starry skies." },
  { d: "soreng", name: "Okhrey", cats: ["Village"], photo: "okhrey", time: "Overnight", dist: "≈ 125 km",
    desc: "A Sherpa village of homestays, monasteries and kitchen gardens on the way to Barsey." },
  { d: "soreng", name: "Daramdin", cats: ["Village", "Heritage"], photo: "daramdin", time: "Half day", dist: "≈ 115 km",
    desc: "A sleepy market village with old gumpas and mixed Lepcha, Limboo and Nepali heritage." },
  { d: "soreng", name: "Soreng Town", cats: ["Town"], photo: "sorengTown", time: "2 hrs", dist: "≈ 120 km",
    desc: "The young district headquarters — a small, friendly hill bazaar with valley views." },
  { d: "soreng", name: "Sombaria", cats: ["Town", "Nature"], photo: "sombaria", time: "2 hrs", dist: "≈ 135 km",
    desc: "A green, terraced valley town known for its Lepcha and Limboo culture and mild climate." }
];

/* ---- Festivals & Events ---- */
export const festivals = [
  { m: "Feb / Mar", name: "Losar", where: "Monasteries statewide", desc: "Tibetan New Year with prayers, masked dances and family feasts." },
  { m: "Feb / Mar", name: "Bumchu", where: "Tashiding Monastery", desc: "The sacred water vase is opened to foretell the year ahead." },
  { m: "May / Jun", name: "Saga Dawa", where: "Gangtok & monasteries", desc: "Holy month of the Buddha — processions of scriptures through the streets." },
  { m: "Aug", name: "Tendong Lho Rum Faat", where: "Tendong Hill", desc: "Lepcha festival honouring the hill that saved their ancestors from a flood." },
  { m: "Aug / Sep", name: "Pang Lhabsol", where: "Statewide", desc: "Unique to Sikkim — honours Mt. Kangchenjunga as guardian deity, with warrior dances." },
  { m: "Oct", name: "Dasain", where: "Statewide", desc: "The biggest Nepali festival — tika blessings, kites and family gatherings." },
  { m: "Oct / Nov", name: "Tihar", where: "Statewide", desc: "Festival of lights — homes and M.G. Marg glow with lamps and garlands." },
  { m: "Dec", name: "Losoong & Winter Carnival", where: "Gangtok, M.G. Marg", desc: "Sikkimese harvest new year, plus food, music & culture festivals on M.G. Marg." }
];

/* ---- Testimonials (replace with genuine guest reviews supplied by the hotel) ---- */
export const testimonials = [
  { q: "You simply cannot beat the location — step out of the lobby and you are on M.G. Marg. Rooms were spotless and the staff arranged our Nathu La permits without any fuss.", n: "Guest Review", s: "Couple · Kolkata", r: 5 },
  { q: "The rooftop restaurant at sunset was the highlight of our Sikkim trip. Warm hospitality, delicious momos and thukpa, and a heater that kept us cosy every night.", n: "Guest Review", s: "Family · Mumbai", r: 5 },
  { q: "Friendly, helpful and genuinely caring team. The travel desk planned our North Sikkim tour end-to-end. Will definitely stay here again on our next visit.", n: "Guest Review", s: "Solo traveller · Bengaluru", r: 5 },
  { q: "Clean, quiet rooms in the middle of everything. Breakfast had great local options and the porters helped with our luggage up the pedestrian street.", n: "Guest Review", s: "Friends · Delhi", r: 5 }
];

/* ---- FAQ ---- */
export const faq = [
  { q: "How do I reach Gangtok?", a: "The nearest major airport is Bagdogra (IXB), about 124 km / 4–5 hours by road. Pakyong Airport (PYG) is about 32 km away with limited flights. The nearest railhead is New Jalpaiguri (NJP), about 120 km. Shared and private taxis run from all three to Gangtok; our front desk can arrange a pickup." },
  { q: "Can cars drive up to the hotel on M.G. Marg?", a: "M.G. Marg is a pedestrian-only zone. Vehicles drop guests at the nearest point a short walk away, and our staff will gladly help with your luggage." },
  { q: "Do I need a permit to visit Sikkim?", a: "Indian nationals do not need a permit to enter Sikkim, but Protected Area Permits are required for places like Tsomgo Lake, Nathu La, Zuluk and North Sikkim. Foreign nationals need a Restricted Area Permit (RAP/ILP) to enter Sikkim. Our travel desk can guide you through the process." },
  { q: "What is the best time to visit?", a: "March to May (spring flowers, clear skies) and October to mid-December (crystal-clear mountain views) are the most popular. Winters are cold but beautiful; June to September is the monsoon with lush scenery but possible landslides." },
  { q: "Can foreign nationals visit Nathu La or Gurudongmar?", a: "Nathu La and Gurudongmar Lake are currently open to Indian nationals only. Foreign nationals can visit Tsomgo Lake, Yumthang and several other areas with the appropriate permits through a registered agent." },
  { q: "Is there altitude sickness risk?", a: "Gangtok sits at about 1,650 m and is comfortable for most people. Places like Nathu La (4,310 m) and Gurudongmar (5,430 m) are very high — ascend gradually, stay hydrated, avoid alcohol and consult a doctor if you have heart or respiratory conditions." },
  { q: "What are the check-in and check-out times?", a: "Standard check-in is from 12:00 noon and check-out is until 11:00 am. Early check-in or late check-out is subject to availability — just ask at the front desk." },
  { q: "How do I book and pay?", a: "Click any 'Book Now' button to go to our secure online booking engine with your dates pre-filled. Rates, availability and payment are handled there. You can also call or WhatsApp our reservations team." }
];

/* ---- Live page: monitored locations & road board ---- */
export const liveLocations = [
  { name: "Gangtok", sub: "East Sikkim · 1,650 m", lat: 27.3314, lon: 88.6138, feature: true },
  { name: "Tsomgo Lake", sub: "Gangtok district · 3,753 m", lat: 27.3743, lon: 88.7637 },
  { name: "Nathu La", sub: "Indo-China border · 4,310 m", lat: 27.3863, lon: 88.8309 },
  { name: "Lachung", sub: "Mangan district · 2,700 m", lat: 27.6891, lon: 88.7443 },
  { name: "Mangan", sub: "North Sikkim HQ · 956 m", lat: 27.5085, lon: 88.5297 },
  { name: "Namchi", sub: "South Sikkim HQ · 1,315 m", lat: 27.1650, lon: 88.3640 },
  { name: "Pelling", sub: "Gyalshing district · 2,150 m", lat: 27.3007, lon: 88.2374 },
  { name: "Zuluk", sub: "Pakyong district · 2,850 m", lat: 27.2510, lon: 88.7770 },
  { name: "Soreng", sub: "Soreng district · 1,300 m", lat: 27.1690, lon: 88.2010 }
];

/* Road status board — updated by the front desk / travel desk from official
   bulletins (Sikkim Police, BRO, district administration). In production this
   can be fed from a JSON endpoint. */
export const roads = {
  updated: "Sample status — travel desk updates this daily.",
  list: [
    { route: "NH-10 · Siliguri – Rangpo – Gangtok", via: "Sevoke, Teesta Bazaar, Rangpo", status: "caution", note: "Main lifeline; prone to landslides in monsoon. Check before departure." },
    { route: "Gangtok – Tsomgo – Nathu La (JN Marg)", via: "Kyongnosla, Baba Mandir", status: "open", note: "Permit required. Subject to snowfall closures in winter." },
    { route: "North Sikkim Highway · Gangtok – Mangan – Lachung", via: "Kabi, Phodong, Chungthang", status: "caution", note: "Permits issued subject to road condition after Chungthang." },
    { route: "Gangtok – Pakyong – Rongli – Zuluk", via: "Rorathang, Rongli", status: "open", note: "Old Silk Route. Permit from Rongli; snow beyond Gnathang in winter." },
    { route: "Gangtok – Namchi – Ravangla", via: "Singtam, Temi / Melli", status: "open", note: "Generally good condition." },
    { route: "Gangtok – Gyalshing – Pelling – Yuksom", via: "Ravangla / Jorethang", status: "open", note: "Long drive (5–6 hrs); start early." }
  ]
};

/* ---- Helpers ---- */
export const P = (k, w, h) => img(photos[k] || k, w, h);
export const distOf = slug => districts.find(d => d.slug === slug);
