import type { Place } from "@/lib/explore/types";

/**
 * Destinations, and the places inside them. Facts come from Wikivoyage, read on
 * 22 December 2026. `months` is when to go, 1 to 12, for trips that do not say.
 */
export const writtenPlaces: Place[] = [
  {
    name: "Thailand",
    line: "Street food, temples and islands, with easy flights and trains between them.",
    facts: [
      { title: "Where to go first", text: "Bangkok and one beach area. Add the north if you have more than a week." },
      { title: "Getting around", text: "Fly between regions, and use trains, vans and ferries inside them." },
      { title: "Best time", text: "November to February for most places. The two coasts have different rains." },
      { title: "How long", text: "Seven to eight days covers a city and a beach." }
    ]
  },
  {
    name: "Japan",
    line: "Quiet temples, bright cities, and trains that make it all easy.",
    facts: [
      { title: "Where to go first", text: "Tokyo and Kyoto, joined by the bullet train." },
      { title: "Getting around", text: "Trains between cities, metro and buses inside them." },
      { title: "Best time", text: "March to May, October and November. June is rainy, and July and August are very hot." },
      { title: "How long", text: "Six days for two cities. Add three for the countryside." }
    ]
  },
  {
    name: "Vietnam",
    line: "Old streets, lantern light and some of the best cheap food anywhere.",
    facts: [
      { title: "Where to go first", text: "Hanoi in the north and Hoi An in the middle." },
      { title: "Getting around", text: "Short flights between regions, then taxis, walking and bicycles." },
      { title: "Best time", text: "February to April suits both. The weather changes a lot from north to south." },
      { title: "How long", text: "Six days for two places." }
    ]
  },
  {
    name: "Bali",
    line: "Rice fields and temples inland, cliffs and surf in the south.",
    facts: [
      { title: "Where to go first", text: "Ubud for the green side, Uluwatu for the sea." },
      { title: "Getting around", text: "A car with a driver is the easy way. Distances are short, but traffic is slow." },
      { title: "Best time", text: "April to October, the drier months." },
      { title: "How long", text: "Five days for two bases." }
    ]
  },
  {
    name: "Kerala",
    line: "Backwaters, tea hills and an old spice port, all in one state.",
    facts: [
      { title: "Where to go first", text: "Kochi, then Munnar, then a night on the backwaters." },
      { title: "Getting around", text: "Hire a car with a driver for the hill roads." },
      { title: "Best time", text: "October to March, after the monsoon." },
      { title: "How long", text: "Six days covers all three." }
    ]
  },
  {
    name: "Kyoto",
    within: "Japan",
    lat: 34.9858,
    lng: 135.7588,
    line: "Red gates, gold pavilions and lanes best seen before breakfast.",
    facts: [
      { title: "Where to stay", text: "Near Kyoto station for trains, or Gion for old streets." },
      { title: "Getting there", text: "About two hours and ten minutes from Tokyo by bullet train." },
      { title: "Best time", text: "April for blossom, November for red leaves. Book both early." },
      { title: "How long", text: "Three nights." }
    ]
  },
  {
    name: "Krabi",
    within: "Thailand",
    lat: 8.0325,
    lng: 98.8215,
    line: "Limestone cliffs, longtail boats and beaches you can only reach by sea.",
    facts: [
      { title: "Where to stay", text: "Ao Nang has the most hotels, food and boats. Railay is prettier but has no road, so everything arrives by boat." },
      { title: "Getting there", text: "Krabi has its own airport. Ao Nang is about 40 minutes away by car, or an hour on the shared shuttle." },
      { title: "Best time", text: "November to April. From May to October the sea can be rough." },
      { title: "How long", text: "Three nights gives you Railay, one island day and a slow evening." }
    ]
  },
  {
    name: "Ubud",
    months: [4, 5, 6, 7, 8, 9, 10],
    within: "Bali",
    lat: -8.5069,
    lng: 115.2625,
    line: "Rice terraces, village paths and temples in the green middle of Bali.",
    facts: [
      { title: "Where to stay", text: "In the centre to walk everywhere, or a little outside for rice-field views." },
      { title: "Getting there", text: "About 35 km from the airport. Allow an hour and a half by car." },
      { title: "Best time", text: "April to October." },
      { title: "How long", text: "Three nights." }
    ]
  },
  {
    name: "Hoi An",
    months: [2, 3, 4],
    within: "Vietnam",
    lat: 15.8775,
    lng: 108.3345,
    line: "A lantern-lit river town you can cross on a bicycle.",
    facts: [
      { title: "Where to stay", text: "Near the Old Town for evenings, or by An Bang beach for mornings." },
      { title: "Getting there", text: "Fly to Da Nang, then about an hour by taxi or shuttle." },
      { title: "Best time", text: "February to April. Late in the year brings heavy rain." },
      { title: "How long", text: "Three nights." }
    ]
  },
  {
    name: "Munnar",
    within: "Kerala",
    lat: 10.0889,
    lng: 77.0595,
    line: "Tea gardens that roll over every hill, and cool, clear mornings.",
    facts: [
      { title: "Where to stay", text: "Outside the town for the views, if you have a car." },
      { title: "Getting there", text: "About four hours by car from Kochi." },
      { title: "Best time", text: "October to March." },
      { title: "How long", text: "Two nights." }
    ]
  },
  {
    name: "Bangkok",
    within: "Thailand",
    lat: 13.75,
    lng: 100.5,
    line: "Street food after dark, temples in the morning, and a river that beats the traffic.",
    facts: [
      { title: "Where to stay", text: "Stay near a BTS or MRT station, or by the river if you want boats and views." },
      { title: "Getting there", text: "The Airport Rail Link reaches Phaya Thai from Suvarnabhumi in about 26 minutes for 45 baht, from about 6 am to midnight." },
      { title: "Best time", text: "November to February. It is hot all year, so do the sights early and rest after lunch." },
      { title: "How long", text: "Three nights covers the old town, Chinatown and one day trip." }
    ]
  },
  {
    name: "Tokyo",
    within: "Japan",
    lat: 35.6812,
    lng: 139.7671,
    line: "Shrines in forests, dinners in alleys, and lights that never stop.",
    facts: [
      { title: "Where to stay", text: "Near a station on the Yamanote line, such as Shinjuku or Ueno." },
      { title: "Getting there", text: "Haneda airport is much closer to the centre than Narita." },
      { title: "Best time", text: "March to May, October and November." },
      { title: "How long", text: "Two or three nights for a first look." }
    ]
  },
  {
    name: "Hanoi",
    within: "Vietnam",
    lat: 21.0337,
    lng: 105.8524,
    line: "A thousand years of streets, with breakfast on every corner.",
    facts: [
      { title: "Where to stay", text: "The Old Quarter, or just south of the lake for quieter nights." },
      { title: "Getting there", text: "About 27 km from the airport. The express bus takes an hour, a taxi less." },
      { title: "Best time", text: "October to April." },
      { title: "How long", text: "Two nights, more with a trip to the bay." }
    ]
  },
  {
    name: "Kochi",
    within: "Kerala",
    lat: 9.966,
    lng: 76.242,
    line: "Fishing nets, spice shops and sea air in an old trading port.",
    facts: [
      { title: "Where to stay", text: "Fort Kochi, where you can walk to most things." },
      { title: "Getting there", text: "The airport is about 40 km from Fort Kochi. Allow an hour and a half." },
      { title: "Best time", text: "October to March." },
      { title: "How long", text: "Two nights." }
    ]
  },
  {
    name: "Chiang Mai",
    months: [11, 12, 1],
    within: "Thailand",
    lat: 18.788,
    lng: 98.986,
    line: "Old temples inside a moat, a mountain above, and the best noodles in the north.",
    facts: [
      { title: "Where to stay", text: "The old city for temples and guesthouses, or Nimman for cafés." },
      { title: "Getting there", text: "The airport is about 4 km from the old city, a 15-minute taxi." },
      { title: "Best time", text: "November to January. Smoke from farm fires can be bad from about February to April." },
      { title: "How long", text: "Four nights, with a Sunday if you can, for the Walking Street." }
    ]
  },
  {
    name: "Phuket",
    within: "Thailand",
    lat: 7.95,
    lng: 98.34,
    line: "Easy beaches, an old town full of colour, and Phang Nga Bay next door.",
    facts: [
      { title: "Where to stay", text: "Kata for families, Kata Noi for quiet. Patong is the busy one." },
      { title: "Getting there", text: "The airport is in the north and Kata is in the south, over an hour by car. The Smart Bus down the west coast costs 100 baht." },
      { title: "Best time", text: "December to March. From May to October, follow the beach flags." },
      { title: "How long", text: "Four nights: one boat day, one old-town morning and two for the beach." }
    ]
  },
  {
    name: "Uluwatu",
    within: "Bali",
    lat: -8.8291,
    lng: 115.0849,
    line: "White cliffs, surf beaches and a temple at the edge of the sea.",
    facts: [
      { title: "Where to stay", text: "Near Padang Padang or Bingin for the beaches." },
      { title: "Getting there", text: "About 21 km from the airport. Allow an hour." },
      { title: "Best time", text: "April to October." },
      { title: "How long", text: "One or two nights." }
    ]
  },
  {
    name: "Koh Lanta",
    within: "Thailand",
    lat: 7.6,
    lng: 99.04,
    line: "Long, quiet beaches in the west and an old trading town on stilts in the east.",
    facts: [
      { title: "Where to stay", text: "The west coast, where the beaches and sunsets are." },
      { title: "Getting there", text: "A shared van from Ao Nang takes about three hours with the car ferry." },
      { title: "Best time", text: "November to April. Outside those months many places close." },
      { title: "How long", text: "Three nights, with one day for the Emerald Cave boat trip." }
    ]
  },
  {
    name: "Alleppey",
    within: "Kerala",
    lat: 9.5,
    lng: 76.348,
    line: "Palm-lined canals and slow houseboats.",
    facts: [
      { title: "Where to stay", text: "On a houseboat for one night, or in a homestay by the water." },
      { title: "Getting there", text: "About an hour and 45 minutes by bus from Kochi." },
      { title: "Best time", text: "October to March." },
      { title: "How long", text: "One night." }
    ]
  },
  {
    name: "Pai",
    within: "Thailand",
    lat: 19.359,
    lng: 98.4405,
    line: "A small valley town with waterfalls, a canyon and cool evenings.",
    facts: [
      { title: "Where to stay", text: "In town if you do not want to drive, or by the river for quiet." },
      { title: "Getting there", text: "A minivan from Chiang Mai, about three hours of steep bends. Take a daytime seat." },
      { title: "Best time", text: "November to January. Pack a warm layer for the evenings." },
      { title: "How long", text: "Two nights." }
    ]
  },
  {
    name: "Ayutthaya",
    within: "Thailand",
    lat: 14.355,
    lng: 100.565,
    line: "The ruined old capital of Thailand, close enough for a day trip.",
    facts: [
      { title: "Where to stay", text: "Most people sleep in Bangkok and come for the day." },
      { title: "Getting there", text: "The train from Bangkok takes 80 minutes to two hours." },
      { title: "Best time", text: "November to February. There is little shade, so start early." },
      { title: "How long", text: "One full day, by bicycle." }
    ]
  },
  {
    name: "Nepal",
    line: "Old city squares in the valley, and a lake with the mountains above it.",
    facts: [
      { title: "Where to go first", text: "Kathmandu for the squares and stupas, then Pokhara for the lake." },
      { title: "Getting there", text: "Fly into Kathmandu. Tourist buses cover the 200 km to Pokhara in six to seven hours, and there are short flights too." },
      { title: "Best time", text: "October to December, when the air is clear. June to August is the monsoon, and flights and hill roads suffer." },
      { title: "How long", text: "A week for both, or four days for one." },
    ],
  },
  {
    name: "Malaysia",
    line: "Hawker stalls, clan houses and shophouse streets on the island of Penang.",
    facts: [
      { title: "Where to go first", text: "George Town, on Penang island, if food is the reason you travel." },
      { title: "Getting there", text: "Fly to Penang, or take the train to Butterworth and cross by ferry." },
      { title: "Best time", text: "December to February is the driest stretch on Penang. September to November is the wettest." },
      { title: "How long", text: "Four days for George Town and the hill." },
    ],
  },
  {
    name: "Rajasthan",
    line: "Pink walls, hill forts and bazaars that open late.",
    facts: [
      { title: "Where to go first", text: "Jaipur, for the old city, the bazaars and Amber." },
      { title: "Getting there", text: "Jaipur has its own airport and is on the main railway line from Delhi." },
      { title: "Best time", text: "October to March, before the heat builds." },
      { title: "How long", text: "Four days for Jaipur without rushing." },
    ],
  },
  {
    name: "Kazakhstan",
    line: "A leafy city with snow mountains at the end of the street.",
    facts: [
      { title: "Where to go first", text: "Almaty, for the markets, the parks and the mountains just outside." },
      { title: "Getting there", text: "Fly to Almaty. Buses from the airport reach the centre in about 30 minutes." },
      { title: "Best time", text: "April to May, which can be wet, or September to October." },
      { title: "How long", text: "Four days for the city and a mountain lake." },
    ],
  },
  {
    name: "Kathmandu",
    within: "Nepal",
    lat: 27.7172,
    lng: 85.324,
    months: [10, 11, 12],
    line: "Durbar squares at opening time, stupas at dusk, and a good lunch in between.",
    facts: [
      { title: "Where to stay", text: "Thamel for food and guesthouses, or Patan and Boudha for quieter evenings." },
      { title: "Getting there", text: "The airport is inside the city. Agree the taxi fare before you get in." },
      { title: "Best time", text: "October to December, for clear air." },
      { title: "How long", text: "Four days covers Kathmandu, Patan, Boudha and Bhaktapur." },
    ],
  },
  {
    name: "Pokhara",
    within: "Nepal",
    lat: 28.2096,
    lng: 83.9856,
    months: [10, 11, 12],
    line: "Boats on Phewa at dawn, a short climb, and the mountains if the clouds let you.",
    facts: [
      { title: "Where to stay", text: "Lakeside, where most rooms and places to eat are." },
      { title: "Getting there", text: "Tourist buses from Kathmandu take six to seven hours for 200 km. Book a day ahead in the busy season." },
      { title: "Best time", text: "October to December. In the rains the peaks often hide." },
      { title: "How long", text: "Four days, with time to do nothing by the lake." },
    ],
  },
  {
    name: "George Town",
    within: "Malaysia",
    lat: 5.4141,
    lng: 100.3288,
    months: [12, 1, 2],
    line: "Breakfast at a hawker stall, clan houses before noon, and noodles after dark.",
    facts: [
      { title: "Where to stay", text: "Inside the old town, so that you can walk to breakfast." },
      { title: "Getting there", text: "The airport is about 16 km south. Ferries from Butterworth leave every 10 to 20 minutes." },
      { title: "Best time", text: "December to February is driest, though it can rain at any time." },
      { title: "How long", text: "Four days, with one trip up Penang Hill." },
    ],
  },
  {
    name: "Jaipur",
    within: "Rajasthan",
    lat: 26.9124,
    lng: 75.7873,
    months: [10, 11, 12, 1, 2, 3],
    line: "Courtyards in the morning, bazaars after dusk, and a fort on the ridge.",
    facts: [
      { title: "Where to stay", text: "The old city for the bazaars, or near Amber for quiet." },
      { title: "Getting there", text: "Jaipur has its own airport, and trains from Delhi stop here." },
      { title: "Best time", text: "October to March. April to June is very hot." },
      { title: "How long", text: "Three or four days." },
    ],
  },
  {
    name: "Almaty",
    within: "Kazakhstan",
    lat: 43.222,
    lng: 76.8512,
    months: [4, 5, 9, 10],
    line: "A market breakfast, a park with a wooden cathedral, and mountains by the afternoon.",
    facts: [
      { title: "Where to stay", text: "Near the centre, so the bazaar and Panfilov Park are a walk away." },
      { title: "Getting there", text: "Airport buses run from 5:30 am to 11 pm and take about 30 minutes to the centre." },
      { title: "Best time", text: "April to May or September to October." },
      { title: "How long", text: "Four days, one of them for the mountains." },
    ],
  },
];

/** The drawing each destination borrows. A place with its own drawing uses its own name. */
const drawings: Record<string, string> = { Thailand: "krabi", Japan: "kyoto", Vietnam: "hoi-an", Bali: "ubud", Kerala: "munnar" };
const drawn = new Set(["kyoto", "krabi", "ubud", "hoi-an", "munnar", "bangkok", "tokyo", "hanoi", "kochi", "chiang-mai", "phuket", "uluwatu", "koh-lanta", "alleppey", "pai", "ayutthaya"]);

export const placeSlug = (name: string) =>
  name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function drawingOf(name: string) {
  const own = placeSlug(name);
  return drawings[name] ?? (drawn.has(own) ? own : undefined);
}
