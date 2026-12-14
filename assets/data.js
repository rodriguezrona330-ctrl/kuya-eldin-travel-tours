/* ============================================================
   Kuya Eldin Travel & Tour — site data
   Edit tours, prices and contact details here. Every page reads from this file.
   ============================================================ */

const SITE = {
  name: "Kuya Eldin Travel & Tour",
  short: "Kuya Eldin",
  domain: "kuyaeldintravelandtour.com",
  phone: "0935 993 5707",
  phoneLink: "+639359935707",
  email: "eldinyahon01@gmail.com",
  messengerPage: "KuYAELDINTRAVELANDTOUR",
  facebook: "https://www.facebook.com/KuYAELDINTRAVELANDTOUR/",
  instagram: "https://www.instagram.com/kuya_eldin_travel_and_tour/",
  tiktok: "https://www.tiktok.com/@kuya.eldin.travel",
  base: "Cagayan de Oro City, Northern Mindanao",
};

/* Booking database (Supabase). The publishable key is safe to be public. */
const SB = {
  url: "https://yxmfslbpfnzgbtbqwmiw.supabase.co",
  key: "sb_publishable_EUxrqqbOPyliKgW6HZ5F6Q_ByrFLN41",
};
const PICKUPS = ["Laguindingan Airport (CGY)", "Cagayan de Oro City (hotel / address)", "Other — I'll message the details"];

/* Photos: Wikimedia Commons (CC BY-SA). Replace with the client's own tour photos before launch. */
const W = (h, file, w = 960) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${h}/${file}/${w}px-${file}`;

const IMG = {
  whiteIsland: W("4/44", "Hibokwhiteisl.jpg"),
  heroSea: W("2/26", "Outrigger_Camiguin_Philippines.jpg", 1920),
  heroPeak: W("0/05", "Mount_Hibok-Hibok_%28Catarman_Volcano%29%2C_Camiguin_Island%2C_Philippines_%2852314108123%29.jpg", 1920),
  heroFalls: W("0/05", "Maria_Cristina_Falls.jpg", 1920),
  outrigger: W("2/26", "Outrigger_Camiguin_Philippines.jpg"),
  coastline: W("8/8e", "Camiguin_island_coastline.jpg"),
  sunken: W("1/1f", "Sunken_Cemetery_-_Camiguin_-_panoramio.jpg"),
  hibokPeak: W("0/05", "Mount_Hibok-Hibok_%28Catarman_Volcano%29%2C_Camiguin_Island%2C_Philippines_%2852314108123%29.jpg"),
  tinago: W("8/8a", "Tinago_Falls.jpg"),
  tinago2: W("d/d3", "Tinago_Falls_Iligan_City_02.JPG"),
  mariaCristina: W("0/05", "Maria_Cristina_Falls.jpg"),
  kaamulan: W("f/f6", "Kaamulan_Festival_2016.jpg"),
  mangima: W("e/e2", "Mangima_Canyon_at_Maluko%2C_Manolo_Fortich%2C_Bukidnon_03.jpg"),
  alalum: W("c/c4", "Ph_bukidnon_sumilao_alalumfalls.jpg"),
  cdoCliffs: W("d/dc", "Cliffs_of_Agusan_Stream_in_Puerto%2C_Cagayan_de_Oro_01.jpg"),
  cdoCity: W("7/7e", "JC_Cagayan_de_Oro_2.JPG"),
};

/* Shared inclusion / exclusion sets */
const EXC_STANDARD = [
  "All rides and entrance fees",
  "Environmental fees and parking fee at Communal Ranch",
  "Habal-habal ride to Roty Peaks & Caribbean Peak",
  "Cedar Falls hopping guide fee",
  "Meals",
];
const EXC_CAMIGUIN = [
  "All rides and entrance fees",
  "Environmental fees and parking fee at Communal Ranch",
  "Habal-habal ride to Roty Peaks & Caribbean Peak",
  "Cedar Falls hopping guide fee",
  "Ferry fare and boat rides",
  "White water rafting expenses",
  "Meals",
];

const TOURS = [
  {
    id: "bukidnon-day-tour",
    name: "Bukidnon Day Tour",
    duration: "Day Tour",
    days: 1,
    price: 1499,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Impasug-ong"],
    img: "assets/img/ranch-lake.jpg",
    tagline: "Ranch views, ridge camps and waterfalls — the best of Impasug-ong in one day.",
    itinerary: [
      {
        title: "Impasug-ong Highlands",
        spots: ["Panimahawa Ridge (optional)", "Communal Ranch", "Lovers Lane View Deck", "Mt. Millionaire", "Roty Peaks Ridge Camp", "ATV ride", "Alalum Falls", "Cedar Falls hopping"],
      },
    ],
    inclusions: ["Pick-up / drop-off in CDO City", "Car and roundtrip transportation", "Driver's fee and driver's meal", "Fuel and car rental", "Tour guide fee"],
    exclusions: EXC_STANDARD,
  },
  {
    id: "2d1n-bukidnon",
    name: "2D1N Bukidnon Tour",
    duration: "2 Days · 1 Night",
    days: 2,
    price: 3499,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Dahilayan", "Impasug-ong"],
    img: "assets/img/forest-park-entrance.jpg",
    tagline: "Cool mountain air, pineapple fields and Bukidnon's famous ranch country.",
    itinerary: [
      { title: "Dahilayan", spots: ["Dahilayan Adventure Park", "Dahilayan Forest Park", "Dahilayan Alpine Village", "Pineapple Plantation Farm", "Camp Phillips"] },
      { title: "Impasug-ong", spots: ["Panimahawa Ridge", "Communal Ranch", "Lovers Lane View Deck", "Mt. Millionaire", "Roty Peaks Ridge Camp", "ATV ride", "Alalum Falls", "Cedar Falls hopping"] },
    ],
    inclusions: ["Pick-up in CDO City or Laguindingan Airport", "Car and roundtrip transportation", "Driver's fee and driver's meal", "Fuel and car rental", "Guest accommodation (1 night)", "Free drone shots at Communal Ranch", "Tour guide fee (exclusive tours)"],
    exclusions: EXC_STANDARD,
  },
  {
    id: "3d2n-bukidnon-cdo",
    name: "3D2N Bukidnon – CDO Tour",
    duration: "3 Days · 2 Nights",
    days: 3,
    price: 4999,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Dahilayan", "Impasug-ong", "Cagayan de Oro"],
    img: "assets/img/cdo-whitewater.jpg",
    tagline: "Highlands by day, city adventures and white water rafting to finish.",
    itinerary: [
      { title: "Dahilayan", spots: ["Dahilayan Adventure Park", "Dahilayan Forest Park", "Dahilayan Alpine Village", "Pineapple Plantation Farm"] },
      { title: "Impasug-ong", spots: ["Panimahawa Ridge (optional)", "ATV ride", "Communal Ranch", "Lovers Lane View Deck", "Roty Peaks Ridge Camp", "Alalum Falls", "Cedar Falls hopping"] },
      { title: "Cagayan de Oro", spots: ["White water rafting (optional)", "Divine Mercy Shrine", "Amaya View", "High Ridge", "Lonewolf Café", "Macahambus Cave", "City Museum", "Pasalubong Center by Vjandep"] },
    ],
    inclusions: ["Pick-up / drop-off", "Car transportation", "Driver / guide", "Driver's meals", "Fuel", "Guest accommodation (2 nights)"],
    exclusions: [...EXC_STANDARD.slice(0, 4), "White water rafting expenses", "Meals"],
  },
  {
    id: "3d2n-northern-mindanao",
    name: "3D2N Northern Mindanao Tour",
    duration: "3 Days · 2 Nights",
    days: 3,
    price: 5800,
    priceNote: "per person · joiner rate",
    setup: "Joiner",
    route: ["Dahilayan", "Impasug-ong", "Camiguin"],
    img: "assets/img/white-island.jpg",
    tagline: "Mountains and islands in one trip — Bukidnon's highlands plus a full Camiguin day.",
    badge: "Joiner Rate",
    itinerary: [
      { title: "Dahilayan", spots: ["Dahilayan Forest Park", "Dahilayan Adventure Park", "Alpine Village", "Camp Phillips", "Pineapple Plantation"] },
      { title: "Impasug-ong", spots: ["Communal Ranch", "7 Tribes (Impasug-ong Tourism)", "Lovers Lane", "Roty Peaks", "ATV ride", "Cedar Falls (optional)"] },
      { title: "Camiguin", spots: ["Tuasan Falls", "White Island", "Mantigue Island", "Sunken Cemetery", "Soda Water Pool", "Katunggan Park (side trip)"] },
    ],
    inclusions: ["Private car rental", "Gas / fuel", "Tour guide / photographer", "Driver's accommodation", "Driver's food", "Guest accommodation (2 nights)"],
    exclusions: ["Meals", "Entrance fees and parking fees", "Habal-habal (if needed)", "Ferry and boat fees"],
  },
  {
    id: "4d3n-bukidnon-camiguin-cdo",
    name: "4D3N Bukidnon – Camiguin – CDO",
    duration: "4 Days · 3 Nights",
    days: 4,
    price: 6750,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Dahilayan", "Impasug-ong", "Camiguin", "Cagayan de Oro"],
    img: "assets/img/forest-park-entrance.jpg",
    photos: ["assets/img/forest-park-entrance.jpg", "assets/img/ranch-lake.jpg", "assets/img/white-island.jpg", "assets/img/cdo-whitewater.jpg"],
    tagline: "Our best-balanced trip: highlands, island hopping and the city in four days.",
    badge: "Most Popular",
    itinerary: [
      { title: "Dahilayan", stay: "Impasug-ong, Bukidnon", spots: ["Dahilayan Adventure Park", "Dahilayan Forest Park", "Dahilayan Alpine Village", "Del Monte Pineapple Plantation", "Camp Phillips"] },
      { title: "Impasug-ong", stay: "CDO City", spots: ["Panimahawa Ridge (optional)", "Communal Ranch", "Mt. Millionaire", "Lovers Lane View Deck", "Roty Peaks Ridge Camp", "ATV ride", "Cedar Falls hopping", "Alalum Falls"] },
      { title: "Camiguin", stay: "CDO City", spots: ["White Island", "Mantigue Island", "Soda Pool", "Tuasan Falls", "Sunken Cemetery", "Ardent Hot Spring", "Tongatok Cliff View"] },
      { title: "Cagayan de Oro", spots: ["White water rafting (optional)", "Divine Mercy Shrine", "Amaya View", "High Ridge", "Lonewolf Café", "Macahambus Cave", "City Museum", "Pasalubong Center by Vjandep", "Sinulom Falls", "Cold Spring"] },
    ],
    inclusions: ["Roundtrip transportation", "Pick-up / drop-off in CDO City or airport", "Driver's fee and driver's meal", "Fuel", "Tour guide fee", "Guest accommodation (3 nights)", "Free drone shots at Communal Ranch"],
    exclusions: EXC_CAMIGUIN,
  },
  {
    id: "5d4n-bukidnon-camiguin-cdo",
    name: "5D4N Bukidnon – Camiguin – CDO",
    duration: "5 Days · 4 Nights",
    days: 5,
    price: 8499,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Dahilayan", "Impasug-ong", "Camiguin", "Cagayan de Oro"],
    img: "assets/img/camiguin-walkway.jpg",
    tagline: "Two full days on Camiguin — waterfalls, hot springs and island sandbars at an easy pace.",
    itinerary: [
      { title: "Dahilayan", spots: ["Dahilayan Adventure Park", "Dahilayan Forest Park", "Dahilayan Alpine Village", "Del Monte Pineapple Plantation", "Camp Phillips"] },
      { title: "Impasug-ong", spots: ["Panimahawa Ridge (optional)", "Communal Ranch", "Mt. Millionaire", "Lovers Lane View Deck", "ATV ride", "Roty Peaks Ridge Camp", "Cedar Falls hopping", "Alalum Falls"] },
      { title: "Camiguin (Day 1)", spots: ["White Island", "Mantigue Island", "Soda Pool", "Tuasan Falls", "Katibawasan Falls"] },
      { title: "Camiguin (Day 2)", spots: ["Sunken Cemetery", "Ardent Hot Spring", "Sto. Niño Cold Spring", "Tongatok Cliff View"] },
      { title: "Cagayan de Oro", spots: ["White water rafting (morning, optional)", "Divine Mercy Shrine", "Amaya View", "High Ridge", "Lonewolf Café", "Macahambus Cave", "Sinulom Falls", "Cold Bulao Spring", "City Museum", "Pasalubong Center by Vjandep"] },
    ],
    inclusions: ["Car transportation", "Pick-up / drop-off at airport or CDO City", "Driver / guide", "Driver's meals", "Fuel", "Guest accommodation (4 nights)", "Free drone shots at Communal Ranch"],
    exclusions: EXC_CAMIGUIN,
  },
  {
    id: "5d4n-bukidnon-valencia-camiguin-cdo",
    name: "5D4N Bukidnon – Valencia – Camiguin – CDO",
    duration: "5 Days · 4 Nights",
    days: 5,
    price: 8499,
    priceNote: "per person",
    setup: "Joiner & Exclusive",
    route: ["Manolo Fortich", "Impasug-ong", "Malaybalay–Valencia", "Camiguin", "Cagayan de Oro"],
    img: "assets/img/pineapple-statue.jpg",
    tagline: "Adds the lakes and springs of Malaybalay and Valencia, with a photographer along the way.",
    itinerary: [
      { title: "Manolo Fortich", stay: "Impasug-ong", spots: ["Camp Phillips Pineapple Statue", "Pine Coop (pineapple ice cream)", "Dahilayan Alpine Village", "Dahilayan Adventure Park", "Dahilayan Forest Park", "Jessie's Diner (optional)", "Pineapple Plantation"] },
      { title: "Impasug-ong", stay: "Impasug-ong", spots: ["Panimahawa Ridge (optional)", "Cedar Falls (optional)", "Communal Ranch", "Lovers Lane", "Roty Peaks Camp", "ATV Kapanglaw (optional)", "Cowboy Town (lunch)", "Impasug-ong Tourism", "Alalum Falls"] },
      { title: "Malaybalay – Valencia", stay: "CDO City", spots: ["Mt. Anahawon paragliding (optional)", "Lake Apo", "Nasuli Spring", "Kaamulan Park", "Pine Ridge", "Abbey of the Transfiguration"] },
      { title: "Camiguin", stay: "CDO City", spots: ["White Island", "Mantigue Island", "Tuasan Falls", "Sunken Cemetery", "Old Church Ruins", "Soda Water Pool", "Sto. Niño Cold Spring"] },
      { title: "Cagayan de Oro", spots: ["White water rafting", "Macahambus Cave", "Cusina Higala", "Amaya View", "The Lonewolf Café", "Pasalubong Center", "Divine Mercy Shrine"] },
    ],
    inclusions: ["Pick-up / drop-off at CGY Airport", "Transportation", "Driver", "Fuel", "Tour guide", "Communal Ranch parking fee", "Photographer", "Guest accommodation (4 nights)", "Free drone shot at Communal Ranch"],
    exclusions: ["Entrance fees", "Environmental fees", "Meals", "Rides at Dahilayan", "Cedar Falls activity", "ATV rides (Kapanglaw stopover)", "Horseback riding at the ranch", "Habal-habal to Roty Peaks", "White water rafting", "Boat fare"],
  },
  {
    id: "6d5n-grand-northern-mindanao",
    name: "6D5N Grand Northern Mindanao",
    duration: "6 Days · 5 Nights",
    days: 6,
    price: null,
    priceNote: "Message us for rates",
    setup: "Joiner & Exclusive",
    route: ["Manolo Fortich", "Impasug-ong", "Malaybalay–Valencia", "Camiguin", "Cagayan de Oro", "Iligan–Marawi"],
    img: "assets/img/ridge-view-deck.jpg",
    tagline: "The complete Northern Mindanao circuit — all the way to Tinago Falls and Lake Lanao.",
    badge: "Complete Circuit",
    itinerary: [
      { title: "Manolo Fortich", spots: ["Camp Phillips Pineapple Statue", "Pine Coop (pineapple ice cream)", "Dahilayan Alpine Village", "Dahilayan Adventure Park", "Dahilayan Forest Park", "Jessie's Diner (optional)", "Pineapple Plantation"] },
      { title: "Impasug-ong", spots: ["Cedar Falls (optional)", "Communal Ranch", "Lovers Lane", "Roty Peaks Camp", "ATV Kapanglaw (optional)", "Cowboy Town (lunch)", "Impasug-ong Tourism", "Alalum Falls"] },
      { title: "Malaybalay – Valencia", spots: ["Lake Apo", "Nasuli Spring", "Kaamulan Park", "Pine Ridge", "Abbey of the Transfiguration"] },
      { title: "Camiguin", spots: ["White Island", "Mantigue Island", "Tuasan Falls", "Sunken Cemetery", "Old Church Ruins", "Soda Water Pool", "Sto. Niño Cold Spring"] },
      { title: "Cagayan de Oro", spots: ["White water rafting", "Macahambus Cave", "Cusina Higala", "Amaya View", "The Lonewolf Café", "Pasalubong Center", "Divine Mercy Shrine"] },
      { title: "Iligan – Marawi", spots: ["Iligan Landmark", "Paseo de Santiago", "Tinago Falls", "Lake Lanao", "Ground Zero", "Airport drop-off"] },
    ],
    inclusions: ["Pick-up / drop-off at CGY Airport", "Transportation", "Driver", "Fuel", "Tour guide", "Communal Ranch parking fee", "Photographer", "Guest accommodation (5 nights)"],
    exclusions: ["Entrance fees", "Environmental fees", "Meals", "Rides at Dahilayan", "Cedar Falls activity", "ATV rides (Kapanglaw stopover)", "Horseback riding at the ranch", "Habal-habal to Roty Peaks", "White water rafting", "Boat fare"],
  },
];

const DESTINATIONS = [
  {
    id: "dahilayan",
    name: "Dahilayan & Manolo Fortich",
    area: "Bukidnon",
    img: IMG.mangima,
    blurb: "Pine forests, alpine-style cabins and endless pineapple fields in Bukidnon's cool uplands.",
    spots: ["Dahilayan Adventure Park", "Dahilayan Forest Park", "Dahilayan Alpine Village", "Del Monte Pineapple Plantation", "Camp Phillips", "Pine Coop pineapple ice cream"],
  },
  {
    id: "impasugong",
    name: "Impasug-ong",
    area: "Bukidnon",
    img: IMG.alalum,
    blurb: "The cowboy country of the south — rolling ranch land, ridge camps and hidden falls.",
    spots: ["Communal Ranch", "Lovers Lane View Deck", "Roty Peaks Ridge Camp", "Mt. Millionaire", "Panimahawa Ridge", "Cedar Falls", "Alalum Falls", "Cowboy Town"],
  },
  {
    id: "valencia",
    name: "Malaybalay & Valencia",
    area: "Bukidnon",
    img: IMG.kaamulan,
    blurb: "Crystal springs, a crater lake and the home of the Kaamulan Festival.",
    spots: ["Lake Apo", "Nasuli Spring", "Kaamulan Park", "Pine Ridge", "Abbey of the Transfiguration", "Mt. Anahawon paragliding"],
  },
  {
    id: "camiguin",
    name: "Camiguin Island",
    area: "Island Province",
    img: IMG.outrigger,
    blurb: "The island born of fire — white sandbars, volcanic springs and the famous Sunken Cemetery.",
    spots: ["White Island", "Mantigue Island", "Sunken Cemetery", "Tuasan Falls", "Katibawasan Falls", "Soda Water Pool", "Ardent Hot Spring", "Sto. Niño Cold Spring", "Old Church Ruins", "Tongatok Cliff View"],
  },
  {
    id: "cdo",
    name: "Cagayan de Oro",
    area: "Misamis Oriental",
    img: IMG.cdoCliffs,
    blurb: "The city of golden friendship — white water rafting, caves and sweeping bay views.",
    spots: ["White water rafting", "Divine Mercy Shrine", "Macahambus Cave", "Amaya View", "High Ridge", "Lonewolf Café", "Sinulom Falls", "City Museum", "Pasalubong Center"],
  },
  {
    id: "iligan",
    name: "Iligan & Marawi",
    area: "Lanao",
    img: IMG.tinago,
    blurb: "The city of majestic waterfalls and the deep blue waters of Lake Lanao.",
    spots: ["Tinago Falls", "Iligan Landmark", "Paseo de Santiago", "Lake Lanao", "Ground Zero"],
  },
];

/* Real tour photos from Kuya Eldin's trips (assets/img) */
const P = (n) => `assets/img/${n}.jpg`;
IMG.hero = P("hero-bukidnon");

const GALLERY = [
  { img: P("pineapple-atv"), cap: "ATV ride through the pineapple fields, Bukidnon", wide: true },
  { img: P("alpine-village-jump"), cap: "Alpine Village, Dahilayan" },
  { img: P("camiguin-sunken-cemetery"), cap: "Sunken Cemetery, Camiguin" },
  { img: P("pineapple-statue"), cap: "Giant pineapple, Camp Phillips" },
  { img: P("cdo-rafting"), cap: "White water rafting, Cagayan de Oro" },
  { img: P("forest-park"), cap: "Dahilayan Forest Park" },
  { img: P("ridge-view-deck"), cap: "Ridge view deck, Bukidnon" },
  { img: P("adventure-park-jump"), cap: "Dahilayan Adventure Park" },
  { img: P("camiguin-walkway"), cap: "Walkway to the Old Volcano, Camiguin" },
  { img: P("ranch-view"), cap: "Ranch views, Impasug-ong", wide: true },
  { img: P("amaya-view"), cap: "Amaya View, Cagayan de Oro" },
  { img: P("pineapple-jump"), cap: "Pineapple fields, Bukidnon" },
  { img: P("camp-phillips"), cap: "Camp Phillips, Bukidnon" },
  { img: P("dahilayan-adventure-park"), cap: "Dahilayan Adventure Park" },
  { img: P("cafe-salzburg"), cap: "Cafe Salzburg, Alpine Village" },
  { img: P("camiguin-sign"), cap: "Camiguin Island" },
  { img: P("highland-cafe"), cap: "Coffee with a view, Bukidnon" },
  { img: P("adventure-park-group"), cap: "Group tour, Dahilayan" },
  { img: P("mountain-coaster"), cap: "Mountain coaster ride" },
  { img: P("camiguin-coast-view"), cap: "Coastal viewpoint, Camiguin" },
  { img: P("dahilayan-pinegrove"), cap: "Pinegrove, Dahilayan" },
  { img: P("airport-pickup"), cap: "Airport pick-up, Laguindingan" },
];

/* Videos page. Add more items here later.
   type "file":      a video saved in assets/video  -> { type: "file", src, poster, title, place }
   type "instagram": an Instagram reel/post link     -> { type: "instagram", url: "https://www.instagram.com/reel/XXXX/", title, place } */
const VIDEOS = [
  { src: "assets/video/reel-DgAKd46T3w0.mp4", poster: "assets/video/reel-DgAKd46T3w0.jpg", label: "Tour reel", title: "Sunrise hike at 5 AM", place: "Panimahawa Ridge, Bukidnon" },
  { src: "assets/video/reel-DgFNXYmv8va.mp4", poster: "assets/video/reel-DgFNXYmv8va.jpg", label: "Tour reel", title: "Horseback ride", place: "Pineapple fields, Bukidnon" },
  { src: "assets/video/reel-Df2Cnafz92L.mp4", poster: "assets/video/reel-Df2Cnafz92L.jpg", label: "Tour reel", title: "Morning ridge hike", place: "Panimahawa Ridge, Bukidnon" },
  { src: "assets/video/drone.mp4", poster: "assets/video/drone-poster.jpg", label: "Drone view", title: "Mindanao from above", place: "Northern Mindanao ridges" },
];
