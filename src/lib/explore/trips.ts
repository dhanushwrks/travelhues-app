import type { WrittenTrip } from "@/lib/explore/types";

/**
 * Trips we wrote under our sample creators, shown on the public pages. Facts come
 * from Wikivoyage, read on 22 December 2026; road distances from OpenStreetMap.
 * Seasons, times and driving hours were not checked against a second source. Times
 * of day are suggestions.
 */
export const writtenTrips: WrittenTrip[] = [
  {
    slug: "tokyo-kyoto",
    title: "Tokyo and Kyoto, first time",
    creator: "mira-sen",
    art: "kyoto",
    who: "Couple",
    style: "Temples, food, early mornings",
    route: [
      { place: "Tokyo", nights: 2 },
      { place: "Kyoto", nights: 3 }
    ],
    about: {
      title: "A 6-day Japan itinerary for a first visit: Tokyo and Kyoto",
      text: [
        "The two cities everyone hopes to see, joined by a bullet train. Tokyo gets two nights for the noise and the neon. Kyoto gets three for the temples, the gardens and the early mornings.",
        "You fly into Tokyo and home from Osaka’s Kansai airport, which saves half a day of going back."
      ],
      best: "March to May, October and November",
      questions: [
        { ask: "How long is the train from Tokyo to Kyoto?", answer: "About two hours and ten minutes on the Tokaido Shinkansen." },
        { ask: "When are the cherry blossoms in Kyoto?", answer: "Usually around the start of April. Rooms are hard to find then, so book early or stay in Osaka." },
        { ask: "Is the bamboo forest free?", answer: "Yes. You do not need to go through the Tenryu-ji temple garden to reach it." },
        { ask: "When should you avoid?", answer: "June is rainy, and July and August are very hot and humid." }
      ]
    },
    months: [3, 4, 5, 10, 11],
    days: [
      {
        place: "Tokyo",
        title: "Land in Tokyo",
        summary: "Dinner in the lanes of Shinjuku",
        text: "Keep the first night simple. Take the train in from Haneda, which is the closer airport, and find dinner in the small lanes around Shinjuku station.",
        stay: "Hotel near Shinjuku station",
        stops: [
          {
            kind: "Eat",
            name: "Shinjuku lanes",
            note: "Tiny counters, grilled skewers, noodles",
            lat: 35.6938,
            lng: 139.7005,
            time: "6:30 pm",
            hop: "Train from the airport",
            book: "Shinjuku food tour"
          }
        ]
      },
      {
        place: "Tokyo",
        title: "Old Tokyo to neon Tokyo",
        summary: "A temple, a forest, a crossing",
        text: "Old, quiet, then loud. Begin at Senso-ji, a temple since 645. Cross the city to the forest around Meiji Jingu, and finish at the Shibuya crossing as the screens light up.",
        stay: "Hotel near Shinjuku station",
        stops: [
          {
            kind: "See",
            name: "Senso-ji",
            note: "The old temple of Asakusa",
            lat: 35.7148,
            lng: 139.7967,
            time: "8:30 am",
            hop: "Metro to Asakusa",
            book: "Tokyo Asakusa walking tour"
          },
          {
            kind: "See",
            name: "Meiji Jingu",
            note: "A shrine inside a city forest",
            lat: 35.6702,
            lng: 139.7027,
            time: "1:00 pm",
            hop: "Metro across the city, about 35 minutes"
          },
          {
            kind: "See",
            name: "Shibuya crossing",
            note: "Best as the lights come on",
            lat: 35.6595,
            lng: 139.7005,
            time: "5:00 pm",
            hop: "Train or walk, 1.3 km"
          }
        ]
      },
      {
        place: "Kyoto",
        title: "Bullet train to Kyoto",
        summary: "Wooden streets at dusk",
        text: "The bullet train to Kyoto takes about two hours and ten minutes. Drop your bags, then walk the wooden streets of Gion at dusk. Ask before you take a photo of anyone.",
        stay: "Small inn near Gion",
        stops: [
          {
            kind: "Go",
            name: "Bullet train to Kyoto",
            note: "Sit on the right for Mount Fuji",
            lat: 34.9858,
            lng: 135.7588,
            time: "12:30 pm",
            hop: "Bullet train from Tokyo, about 2 hours 10 minutes",
            book: "Shinkansen Tokyo to Kyoto ticket"
          },
          {
            kind: "See",
            name: "Gion",
            note: "Wooden streets and lanterns",
            lat: 35.0037,
            lng: 135.7752,
            time: "5:00 pm",
            hop: "Bus or taxi, 3 km, about 15 minutes"
          }
        ]
      },
      {
        place: "Kyoto",
        title: "Red gates and old lanes",
        summary: "Red gates early, a hillside temple later",
        text: "Get to Fushimi Inari early and keep climbing: the crowds thin out as the red gates go up the hill. In the afternoon, visit Kiyomizu-dera and the old lanes below it.",
        stay: "Small inn near Gion",
        stops: [
          {
            kind: "See",
            name: "Fushimi Inari",
            note: "Climb past the first crowds",
            lat: 34.9671,
            lng: 135.7727,
            time: "7:00 am",
            hop: "Train to Inari station"
          },
          {
            kind: "See",
            name: "Kiyomizu-dera",
            note: "The wooden stage above the trees",
            lat: 34.9949,
            lng: 135.785,
            time: "2:00 pm",
            hop: "Bus or taxi, 5 km, about 20 minutes",
            book: "Kyoto tea ceremony"
          }
        ]
      },
      {
        place: "Kyoto",
        title: "Bamboo and gold",
        summary: "A bamboo path, then gold on a pond",
        text: "The bamboo path at Arashiyama is free, and calmest just after sunrise. Then cross town for Kinkaku-ji, the golden pavilion on its pond.",
        stay: "Small inn near Gion",
        stops: [
          {
            kind: "See",
            name: "Arashiyama bamboo path",
            note: "Free, and calmest at sunrise",
            lat: 35.017,
            lng: 135.6717,
            time: "7:30 am",
            hop: "Train to Saga-Arashiyama, then walk",
            book: "Arashiyama tour Kyoto"
          },
          {
            kind: "See",
            name: "Kinkaku-ji",
            note: "The golden pavilion",
            lat: 35.0394,
            lng: 135.7292,
            time: "1:00 pm",
            hop: "Taxi, 7 km, about 25 minutes"
          }
        ]
      },
      {
        place: "Kyoto",
        title: "Fly home from Osaka",
        summary: "Straight to Kansai airport",
        text: "Fly home from Kansai airport so you do not have to go back to Tokyo. The Haruka express runs there straight from Kyoto station.",
        stops: [
          {
            kind: "Go",
            name: "Haruka express",
            note: "From Kyoto station to Kansai airport",
            lat: 34.9858,
            lng: 135.7588,
            time: "4 hours before your flight",
            hop: "Haruka express to the airport, 75 to 80 minutes",
            book: "Haruka express Kyoto to Kansai airport"
          }
        ]
      }
    ]
  },
  {
    slug: "ubud-uluwatu",
    title: "Ubud paths and Uluwatu cliffs",
    creator: "dewi-putri",
    art: "ubud",
    who: "Couple",
    style: "Rice fields, temples, sunsets",
    route: [
      { place: "Ubud", nights: 3 },
      { place: "Uluwatu", nights: 1 }
    ],
    about: {
      title: "A 5-day Bali itinerary: Ubud and Uluwatu",
      text: [
        "Three nights among rice fields, then one on the cliffs in the south. It is a short trip that still shows you both sides of Bali: green and quiet, then blue and dramatic.",
        "You change hotels once. Mornings start early to beat the heat and the traffic, and most afternoons are free for a pool or a long lunch."
      ],
      best: "April to October",
      questions: [
        { ask: "Is 5 days enough for Bali?", answer: "Yes, if you pick two bases. Trying to see the whole island in five days means spending most of it in a car." },
        { ask: "How do you get around Bali?", answer: "Hire a car with a driver for the day, or use metered taxis. Trips outside the south can cost more, because the driver returns empty." },
        { ask: "What time is the Kecak dance at Uluwatu?", answer: "Every day from 6 pm to 7 pm. Arrive early for a good seat." },
        { ask: "Do visitors pay a tourist levy?", answer: "Yes. Bali has a levy for foreign visitors. Check the amount and pay on the official Love Bali site." }
      ]
    },
    months: [4, 5, 6, 7, 8, 9, 10],
    days: [
      {
        place: "Ubud",
        title: "Land and head inland",
        summary: "Settle in, then an early dinner",
        text: "Ubud is about 35 km inland from the airport, and the last part is slow. Drop your bags, walk to the palace in the middle of town, and eat nearby.",
        stay: "Guesthouse in the rice fields",
        stops: [
          {
            kind: "Go",
            name: "Bali airport to Ubud",
            note: "Meet your driver at arrivals",
            lat: -8.7467,
            lng: 115.167,
            time: "3:00 pm",
            hop: "Land at Bali airport",
            book: "Bali airport transfer Ubud"
          },
          {
            kind: "See",
            name: "Ubud Palace",
            note: "The heart of the town",
            lat: -8.5069,
            lng: 115.2625,
            time: "6:00 pm",
            hop: "Car, 35 km. Allow an hour and a half in traffic."
          }
        ]
      },
      {
        place: "Ubud",
        title: "Rice terraces and holy water",
        summary: "A day with a driver",
        text: "Hire a car with a driver for the day. See the rice terraces before the crowds, then go on to Tirta Empul, a temple built around a holy spring. Bring a sarong, or borrow one at the gate.",
        stay: "Guesthouse in the rice fields",
        stops: [
          {
            kind: "See",
            name: "Tegallalang rice terraces",
            note: "Go early for soft light and space",
            lat: -8.4316,
            lng: 115.2794,
            time: "8:00 am",
            hop: "Car, 10 km, about 25 minutes",
            book: "Ubud rice terrace and temple tour"
          },
          {
            kind: "See",
            name: "Tirta Empul",
            note: "A temple around a holy spring",
            lat: -8.4156,
            lng: 115.3153,
            time: "10:30 am",
            hop: "Car, 7 km, about 20 minutes"
          }
        ]
      },
      {
        place: "Ubud",
        title: "A ridge walk and the monkeys",
        summary: "Ubud on foot",
        text: "Walk the Campuhan ridge while it is cool: a paved path of about 2 km along a green hilltop. After lunch, visit the Monkey Forest, and keep food, glasses and phones out of reach.",
        stay: "Guesthouse in the rice fields",
        stops: [
          {
            kind: "See",
            name: "Campuhan ridge walk",
            note: "About 2 km, paved, little shade",
            lat: -8.5035,
            lng: 115.2545,
            time: "7:00 am",
            hop: "Walk from the centre of Ubud"
          },
          {
            kind: "See",
            name: "Monkey Forest",
            note: "Keep food and phones out of sight",
            lat: -8.5188,
            lng: 115.2588,
            time: "2:00 pm",
            hop: "Walk or a short ride through town",
            book: "Ubud cooking class"
          },
          {
            kind: "Tip",
            name: "Take a cooking class",
            note: "Many farms around Ubud teach one"
          }
        ]
      },
      {
        place: "Uluwatu",
        title: "Down to the cliffs",
        summary: "A beach, then the fire dance",
        text: "Swap rice fields for cliffs. Swim at Padang Padang, a small beach between rocks, then be at the temple before six for the Kecak fire dance as the sun sets.",
        stay: "Clifftop room near Bingin",
        stops: [
          {
            kind: "See",
            name: "Padang Padang beach",
            note: "Small, pretty, between rocks",
            lat: -8.8111,
            lng: 115.1036,
            time: "1:00 pm",
            hop: "Car from Ubud, 52 km. Allow two hours."
          },
          {
            kind: "See",
            name: "Uluwatu temple and Kecak",
            note: "Daily from 6 pm to 7 pm",
            lat: -8.8291,
            lng: 115.0849,
            time: "5:00 pm",
            hop: "Car, 4 km, about 10 minutes",
            book: "Uluwatu Kecak dance ticket"
          }
        ]
      },
      {
        place: "Uluwatu",
        title: "Fly home",
        summary: "One last swim",
        text: "One more swim if your flight is late. The airport is close, but the traffic is not kind.",
        stops: [
          {
            kind: "Go",
            name: "Bali airport",
            note: "Leave more time than the map says",
            lat: -8.7467,
            lng: 115.167,
            time: "4 hours before your flight",
            hop: "Car, 21 km. Allow an hour."
          }
        ]
      }
    ]
  },
  {
    slug: "hanoi-hoi-an",
    title: "Hanoi streets, Hoi An lanterns",
    creator: "linh-tran",
    art: "hoi-an",
    who: "Friends",
    style: "Street food, bicycles, old towns",
    route: [
      { place: "Hanoi", nights: 2 },
      { place: "Hoi An", nights: 3 }
    ],
    about: {
      title: "A 6-day Vietnam itinerary: Hanoi and Hoi An",
      text: [
        "Two cities that could not be more different. Hanoi is loud, close and full of food. Hoi An is lanterns, bicycles and a beach ten minutes away.",
        "One short flight joins them, so you spend your days on foot or on two wheels and not on a bus."
      ],
      best: "February to April",
      questions: [
        { ask: "How do you get from Hanoi to Hoi An?", answer: "Fly to Da Nang, then take a taxi or shuttle for about an hour. Hoi An has no airport of its own." },
        { ask: "Do you need a ticket for Hoi An Old Town?", answer: "Walking around is free. The historic houses and halls use a ticket that covers several of them." },
        { ask: "When does it rain in Hoi An?", answer: "There is a short, heavy rainy season with the northeast monsoon late in the year. From February it is dry and pleasant, and by July it is very hot." },
        { ask: "Is Hoi An good for beginners on a bicycle?", answer: "Yes. It is flat, the distances are short, and cycling is one of the best ways to get around." }
      ]
    },
    months: [2, 3, 4],
    days: [
      {
        place: "Hanoi",
        title: "Land in Hanoi",
        summary: "Street food, then a walk by the water",
        text: "The Old Quarter is a maze of small streets, best on foot. Walk down to Hoan Kiem Lake, where the road closes to traffic at weekends, and eat wherever the stools are full.",
        stay: "Small hotel in the Old Quarter",
        stops: [
          {
            kind: "Eat",
            name: "Old Quarter",
            note: "Follow the busiest little stools",
            lat: 21.0337,
            lng: 105.8524,
            time: "4:30 pm",
            hop: "Taxi from the airport, 27 km, about 45 minutes. Use the taxi stand outside arrivals.",
            book: "Hanoi street food tour"
          },
          {
            kind: "See",
            name: "Hoan Kiem Lake",
            note: "Traffic-free at weekends",
            lat: 21.0287,
            lng: 105.8524,
            time: "6:30 pm",
            hop: "Walk, about 10 minutes"
          }
        ]
      },
      {
        place: "Hanoi",
        title: "A quiet morning in Hanoi",
        summary: "A solemn morning, then quiet courtyards",
        text: "Start early at the Ho Chi Minh Mausoleum, which opens in the morning only and closes for a couple of months around the end of the year. Then cool off in the courtyards of the Temple of Literature.",
        stay: "Small hotel in the Old Quarter",
        stops: [
          {
            kind: "See",
            name: "Ho Chi Minh Mausoleum",
            note: "Mornings only; cover shoulders and knees",
            lat: 21.0368,
            lng: 105.8347,
            time: "8:00 am",
            hop: "Taxi from the Old Quarter"
          },
          {
            kind: "See",
            name: "Temple of Literature",
            note: "Courtyards, gates and stone turtles",
            lat: 21.0283,
            lng: 105.8355,
            time: "10:30 am",
            hop: "Walk, 1.3 km, about 15 minutes",
            book: "Hanoi city tour Temple of Literature"
          }
        ]
      },
      {
        place: "Hoi An",
        title: "Fly south to Hoi An",
        summary: "Lanterns by the river",
        text: "Fly south to Da Nang and drive down to Hoi An. The Old Town is at its best after dark, when silk lanterns light the riverfront.",
        stay: "Homestay near the Old Town",
        stops: [
          {
            kind: "Go",
            name: "Fly to Da Nang",
            note: "The nearest airport to Hoi An",
            lat: 16.0439,
            lng: 108.1994,
            time: "12:00 pm",
            hop: "Morning flight from Hanoi",
            book: "Da Nang airport to Hoi An transfer"
          },
          {
            kind: "See",
            name: "Hoi An Old Town",
            note: "Come after dark",
            lat: 15.8775,
            lng: 108.3345,
            time: "5:30 pm",
            hop: "Taxi or shuttle, 31 km, about an hour"
          }
        ]
      },
      {
        place: "Hoi An",
        title: "Bicycles, herbs and the beach",
        summary: "A slow loop on two wheels",
        text: "Hoi An is made for bicycles, and many guesthouses lend them. Ride through the vegetable gardens at Tra Que, then keep going to the sea at An Bang.",
        stay: "Homestay near the Old Town",
        stops: [
          {
            kind: "See",
            name: "Tra Que vegetable village",
            note: "Herb gardens and cooking classes",
            lat: 15.902,
            lng: 108.339,
            time: "8:00 am",
            hop: "Bicycle, 3.4 km, about 15 minutes",
            book: "Tra Que village cooking class"
          },
          {
            kind: "See",
            name: "An Bang beach",
            note: "Rest under a palm umbrella",
            lat: 15.913,
            lng: 108.343,
            time: "10:30 am",
            hop: "Bicycle, 1.6 km, about 8 minutes"
          }
        ]
      },
      {
        place: "Hoi An",
        title: "My Son and a paper lantern",
        summary: "Old temples, then the river",
        text: "My Son is a valley of brick temples built by the Cham kingdom. Go early or late, when there are few tourists. Back in town, take a small boat on the river and float a paper lantern.",
        stay: "Homestay near the Old Town",
        stops: [
          {
            kind: "See",
            name: "My Son",
            note: "Brick temples in a green valley",
            lat: 15.772,
            lng: 108.124,
            time: "7:30 am",
            hop: "Car, 40 km, about an hour",
            book: "My Son sanctuary tour from Hoi An"
          },
          {
            kind: "Do",
            name: "Lantern boat",
            note: "Small boats leave from the riverfront",
            lat: 15.879,
            lng: 108.328,
            time: "6:00 pm",
            hop: "Car back to Hoi An, then walk"
          }
        ]
      },
      {
        place: "Hoi An",
        title: "Fly home from Da Nang",
        summary: "Collect your tailoring first",
        text: "Pick up anything the tailors made for you, have one last bowl of cao lau, and head for Da Nang.",
        stops: [
          {
            kind: "Go",
            name: "Da Nang airport",
            note: "About an hour from Hoi An",
            lat: 16.0439,
            lng: 108.1994,
            time: "3 hours before your flight",
            hop: "Taxi or shuttle, 31 km, about an hour"
          }
        ]
      }
    ]
  },
  {
    slug: "kerala-family",
    title: "Kerala with family: sea, tea, backwaters",
    creator: "rohan-iyer",
    art: "munnar",
    who: "Family",
    style: "Easy pace, vegetarian friendly",
    route: [
      { place: "Kochi", nights: 2 },
      { place: "Munnar", nights: 2 },
      { place: "Alleppey", nights: 1 }
    ],
    about: {
      title: "A 6-day Kerala itinerary with family: Kochi, Munnar and Alleppey",
      text: [
        "Sea, hills and backwaters in under a week. You start in old Kochi, climb to the tea gardens of Munnar, and finish on the water in Alleppey.",
        "There are two long drives, on days three and five. The rest is gentle, and good vegetarian food is easy to find everywhere."
      ],
      best: "October to March",
      questions: [
        { ask: "How far is Munnar from Kochi?", answer: "About 130 km. Allow four hours by car, because the last part is steep and winding." },
        { ask: "When is the best time to visit Munnar?", answer: "From October to March, after the monsoon." },
        { ask: "Can families stay on a houseboat?", answer: "Yes. Many have two or more bedrooms. Book ahead in the busy season, and look at the boat before you pay the rest." },
        { ask: "Is the monsoon a bad time?", answer: "It rains hard, but some people come for exactly that. Hill roads can be slow, so leave spare time." }
      ]
    },
    months: [1, 2, 3, 10, 11, 12],
    days: [
      {
        place: "Kochi",
        title: "Land in Kochi",
        summary: "Fishing nets at sunset",
        text: "The airport is a long way from the old town, so do little else today. Reach Fort Kochi in time to see the Chinese fishing nets rise and fall against the sunset.",
        stay: "Heritage homestay in Fort Kochi",
        stops: [
          {
            kind: "Go",
            name: "Kochi airport to Fort Kochi",
            note: "Agree the fare at the counter",
            lat: 10.152,
            lng: 76.3919,
            time: "2:00 pm",
            hop: "Land at Kochi airport"
          },
          {
            kind: "See",
            name: "Chinese fishing nets",
            note: "They rise and fall by hand",
            lat: 9.966,
            lng: 76.242,
            time: "5:30 pm",
            hop: "Taxi, 40 km, about an hour and a half"
          }
        ]
      },
      {
        place: "Kochi",
        title: "Fort Kochi on foot",
        summary: "Spices, murals and a show",
        text: "Walk the shady streets of Fort Kochi before it gets hot, then see the painted walls of Mattancherry Palace and the spice shops around it. In the evening, watch a Kathakali show.",
        stay: "Heritage homestay in Fort Kochi",
        stops: [
          {
            kind: "See",
            name: "Fort Kochi streets",
            note: "Shady lanes, cafés and old churches",
            lat: 9.9635,
            lng: 76.2435,
            time: "8:30 am",
            hop: "Walk from your hotel"
          },
          {
            kind: "See",
            name: "Mattancherry Palace",
            note: "Painted walls and the spice market",
            lat: 9.9583,
            lng: 76.2592,
            time: "11:00 am",
            hop: "Auto, 2.5 km, about 10 minutes"
          },
          {
            kind: "Do",
            name: "Kathakali show",
            note: "Come early to watch the make-up",
            book: "Kathakali show Kochi"
          }
        ]
      },
      {
        place: "Munnar",
        title: "Up to the tea hills",
        summary: "A long, green drive",
        text: "The drive climbs from the coast into tea country. Leave after breakfast, and stop for tea and a stretch: the last hour is all bends.",
        stay: "Cottage above the tea gardens",
        stops: [
          {
            kind: "Go",
            name: "Drive to Munnar",
            note: "Carry something for motion sickness",
            lat: 10.0889,
            lng: 77.0595,
            time: "2:00 pm",
            hop: "Car, 129 km. Allow four hours.",
            book: "Kochi to Munnar taxi"
          }
        ]
      },
      {
        place: "Munnar",
        title: "Mountain goats and tea",
        summary: "Mountain goats, then tea",
        text: "Reach the ticket counter at Eravikulam before 8:30 am, or the queue can take hours. It is home to a rare mountain goat, the Nilgiri tahr. Keep the afternoon for the tea museum and a slow cup.",
        stay: "Cottage above the tea gardens",
        stops: [
          {
            kind: "See",
            name: "Eravikulam National Park",
            note: "At the counter before 8:30 am",
            lat: 10.1285,
            lng: 77.0475,
            time: "8:00 am",
            hop: "Car, about 45 minutes",
            book: "Munnar sightseeing tour"
          },
          {
            kind: "See",
            name: "Tea Museum",
            note: "How the leaf becomes the cup",
            lat: 10.094,
            lng: 77.048,
            time: "2:30 pm",
            hop: "Car back to town, about 45 minutes"
          }
        ]
      },
      {
        place: "Alleppey",
        title: "A night on the backwaters",
        summary: "Down the hills to the water",
        text: "Come down from the hills to the backwaters and sleep on a houseboat, or take a small boat for a few hours if the children prefer dry land. Book ahead in the busy season.",
        stay: "Houseboat",
        stops: [
          {
            kind: "Do",
            name: "Alleppey houseboat",
            note: "Lunch on board, then drift",
            lat: 9.5,
            lng: 76.348,
            time: "1:00 pm",
            hop: "Car, 155 km. Allow five hours, so leave early.",
            book: "Alleppey houseboat"
          }
        ]
      },
      {
        place: "Alleppey",
        title: "Fly home from Kochi",
        summary: "Back up the coast",
        text: "Breakfast on the water, then back up the coast to the airport.",
        stops: [
          {
            kind: "Go",
            name: "Kochi airport",
            note: "Leave after breakfast",
            lat: 10.152,
            lng: 76.3919,
            time: "5 hours before your flight",
            hop: "Car, 87 km. Allow two and a half hours."
          }
        ]
      }
    ]
  },
  {
    slug: "krabi-koh-lanta",
    title: "Krabi and Koh Lanta, no rush",
    creator: "ploy-suwan",
    art: "krabi",
    who: "Couple",
    style: "Beaches, snorkelling, slow days",
    route: [
      { place: "Krabi", nights: 3 },
      { place: "Koh Lanta", nights: 3 }
    ],
    about: {
      title: "A 7-day Krabi and Koh Lanta itinerary for couples",
      text: [
        "This week pairs the two sides of the Andaman coast. You get three nights in Ao Nang, close to the boats, cliffs and night markets, then three on Koh Lanta, where the beaches are long and the evenings are quiet.",
        "You move hotels once, and you reach the island by road and ferry, with no second flight. Three days have a boat trip or a transfer. The others leave the afternoon free for the beach."
      ],
      best: "November to April",
      questions: [
        { ask: "Is 7 days enough for Krabi and Koh Lanta?", answer: "Yes. Three nights in each gives you Railay, two boat days and time to do nothing, with one hotel change." },
        { ask: "How do you get from Krabi to Koh Lanta?", answer: "A shared van takes about three hours from Ao Nang and includes the car ferry. In high season the ferry queue can be long, so go in the morning." },
        { ask: "When should you not go?", answer: "From May to October the sea on this coast can be rough, many places on Lanta close, and boats run less often." },
        { ask: "Do you need cash?", answer: "Bring some for boats, park fees and small places to eat." }
      ]
    },
    months: [1, 2, 3, 4, 11, 12],
    days: [
      {
        place: "Krabi",
        title: "Land in Krabi",
        summary: "Ao Nang and the sunset",
        text: "Base yourself in Ao Nang, which has the most hotels, food and boats in Krabi. Leave your bags, walk the beach while the light goes, then eat your way through the night market.",
        stay: "Ao Nang beach stay",
        stops: [
          {
            kind: "See",
            name: "Ao Nang beach at sunset",
            note: "Walk the beach road to the west end",
            lat: 8.0325,
            lng: 98.8215,
            time: "5:00 pm",
            hop: "Car from Krabi airport, 28 km, about 40 minutes. The shared shuttle takes about an hour."
          },
          {
            kind: "Eat",
            name: "Ao Nang night market",
            note: "Grilled seafood and roti",
            lat: 8.0375,
            lng: 98.8285,
            time: "7:00 pm",
            hop: "Walk or tuk-tuk, 1.7 km"
          }
        ]
      },
      {
        place: "Krabi",
        title: "Railay by longtail",
        summary: "Beaches you can only reach by boat",
        text: "Cliffs cut Railay off from the road, so everyone comes by boat. You step through shallow water to board: wear shorts and carry little. Phra Nang, at the tip, is the prettiest beach.",
        stay: "Ao Nang beach stay",
        stops: [
          {
            kind: "Go",
            name: "Longtail to Railay",
            note: "From Ao Nang beach; boats leave when full",
            lat: 8.0305,
            lng: 98.8255,
            time: "9:00 am",
            hop: "Walk to the boat stand on Ao Nang beach"
          },
          {
            kind: "See",
            name: "Phra Nang beach",
            note: "Limestone cliffs and the cave shrine",
            lat: 8.0053,
            lng: 98.8375,
            time: "9:45 am",
            hop: "Longtail boat, about 10 minutes",
            book: "Railay Krabi kayaking"
          },
          {
            kind: "See",
            name: "Railay viewpoint",
            note: "Steep and muddy: go only in dry weather",
            lat: 8.0088,
            lng: 98.8412,
            time: "11:30 am",
            hop: "A short walk back from the beach"
          }
        ]
      },
      {
        place: "Krabi",
        title: "Four islands by boat",
        summary: "Snorkel day out of Ao Nang",
        text: "A day of swimming and snorkelling off the islands you can see from the beach. Before you pay, ask what is included and whether the park fee is extra.",
        stay: "Ao Nang beach stay",
        stops: [
          {
            kind: "Do",
            name: "Four islands boat trip",
            note: "Book the day before; pay the park fee on board",
            lat: 7.974,
            lng: 98.81,
            time: "8:30 am",
            hop: "Most trips pick you up from your hotel",
            book: "Krabi four islands tour"
          },
          {
            kind: "Tip",
            name: "Reef-safe sunscreen",
            note: "Bring your own; the boats do not supply it"
          }
        ]
      },
      {
        place: "Koh Lanta",
        title: "Over to Koh Lanta",
        summary: "Van and car ferry, about three hours",
        text: "Today you swap the busy coast for a quiet island. Queues for the car ferry can be long in high season, so take a morning van. Settle on the west coast, where the beaches and sunsets are.",
        stay: "Long Beach bungalow",
        stops: [
          {
            kind: "Go",
            name: "Van with ferry to Lanta",
            note: "Hotel pickup in Ao Nang; book it a day ahead",
            lat: 8.0345,
            lng: 98.8265,
            time: "9:00 am",
            hop: "Hotel pickup in Ao Nang",
            book: "Ao Nang to Koh Lanta transfer"
          },
          {
            kind: "See",
            name: "Long Beach sunset",
            note: "Quiet beach bars, early nights",
            lat: 7.623,
            lng: 99.0275,
            time: "6:00 pm",
            hop: "Shared van and car ferry, about three hours"
          }
        ]
      },
      {
        place: "Koh Lanta",
        title: "Lanta old town",
        summary: "Stilt houses, a lighthouse, seafood",
        text: "Lanta Old Town was a harbour for Chinese and Arab traders, and still mixes Thai, Chinese and sea-gypsy families. Go on to the lighthouse at the southern tip, then end in Saladan for dinner.",
        stay: "Long Beach bungalow",
        stops: [
          {
            kind: "See",
            name: "Lanta old town",
            note: "Wooden stilt houses on the east coast",
            lat: 7.532,
            lng: 99.096,
            time: "9:30 am",
            hop: "Taxi or scooter, 15 km, about 30 minutes"
          },
          {
            kind: "See",
            name: "Mu Ko Lanta national park",
            note: "Lighthouse walk at the southern tip",
            lat: 7.4725,
            lng: 99.099,
            time: "12:30 pm",
            hop: "By road, 19 km, about 45 minutes",
            book: "Koh Lanta national park tour"
          },
          {
            kind: "Eat",
            name: "Seafood in Saladan",
            note: "Pick your fish by weight",
            lat: 7.652,
            lng: 99.036,
            time: "6:30 pm",
            hop: "By road, 24 km, about 50 minutes"
          }
        ]
      },
      {
        place: "Koh Lanta",
        title: "Snorkel day",
        summary: "Islands south of Lanta",
        text: "The best-known stop is the Emerald Cave: you swim 80 metres through the dark, in a life jacket and behind a guide, to a hidden lagoon. Not for you? Stay on the boat and snorkel at the other stops.",
        stay: "Long Beach bungalow",
        stops: [
          {
            kind: "Do",
            name: "Four islands snorkel from Lanta",
            note: "Emerald Cave swim if the tide allows",
            lat: 7.371,
            lng: 99.284,
            time: "8:30 am",
            hop: "Most trips pick you up from your hotel",
            book: "Koh Lanta four islands Emerald Cave"
          }
        ]
      },
      {
        place: "Krabi",
        title: "Fly home from Krabi",
        summary: "Ferry and van back to the airport",
        text: "Shared vans stop for other people, so give yourself plenty of time. If your flight is before noon, spend the last night near Krabi airport instead.",
        stops: [
          {
            kind: "Go",
            name: "Leave early",
            note: "Allow three to four hours to the airport by shared van",
            lat: 8.0992,
            lng: 98.9862,
            time: "8:00 am",
            hop: "Shared van and car ferry, three to four hours",
            book: "Koh Lanta to Krabi airport transfer"
          }
        ]
      }
    ]
  },
  {
    slug: "bangkok-phuket-family",
    title: "Bangkok and Phuket with family",
    creator: "rohan-iyer",
    art: "phuket",
    who: "Family",
    style: "Easy pace, vegetarian friendly",
    route: [
      { place: "Bangkok", nights: 3 },
      { place: "Phuket", nights: 4 }
    ],
    about: {
      title: "An 8-day Bangkok and Phuket itinerary with kids and parents",
      text: [
        "Two hotels, one main sight a day, and a beach at the end. The Bangkok days start early and stop by lunch, so children can nap and grandparents can rest.",
        "Phuket is four nights in Kata, a calm beach that suits families. There is one boat day, one morning in the old town, and one day with no plan at all."
      ],
      best: "December to March",
      questions: [
        { ask: "Is Thailand good for vegetarian families?", answer: "Yes, if you know the word to look for. “Jay” means food without meat or fish, and yellow flags mark stalls that serve it." },
        { ask: "Which Phuket beach is best with children?", answer: "Kata is a good base: about a kilometre long and calmer than Patong. Kata Noi, just south, is quieter still." },
        { ask: "Do children need an arrival card?", answer: "Yes. Every traveller needs their own Thailand Digital Arrival Card, children included. It is free." },
        { ask: "Is it safe to swim in Phuket all year?", answer: "No. From May to October the surf and currents can be dangerous. Follow the flags on the beach." }
      ]
    },
    months: [1, 2, 3, 12],
    days: [
      {
        place: "Bangkok",
        title: "Land in Bangkok",
        summary: "Settle in, an early dinner",
        text: "With children and bags, take a metered taxi from the official queue at the airport. Do nothing else today: eat early and sleep. Look for the word “jay”, which means food without meat or fish.",
        stay: "Family room near the BTS",
        stops: [
          {
            kind: "Tip",
            name: "Rest after the flight",
            note: "Most flights from India land early; book early check-in"
          },
          {
            kind: "Eat",
            name: "Vegetarian dinner",
            note: "Look for the yellow “jay” flags for vegetarian food"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Grand Palace and Wat Pho",
        summary: "Before the heat, back for a nap",
        text: "Be at the Grand Palace when it opens at 8:30 am, before the heat. Shoulders and knees must be covered. Wat Pho and its giant reclining Buddha are next door. Go back to the hotel for the afternoon.",
        stay: "Family room near the BTS",
        stops: [
          {
            kind: "See",
            name: "Grand Palace",
            note: "Long trousers and covered shoulders for everyone",
            lat: 13.75,
            lng: 100.4914,
            time: "8:30 am",
            hop: "Taxi from your hotel",
            book: "Bangkok Grand Palace tour"
          },
          {
            kind: "See",
            name: "Wat Pho",
            note: "Shady, and the kids like the giant Buddha",
            lat: 13.7465,
            lng: 100.493,
            time: "10:30 am",
            hop: "Walk, 1.3 km, about 15 minutes"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "A day for the kids",
        summary: "Aquarium and the river",
        text: "Keep the hottest hours indoors at the aquarium, then get on the river as the light goes and the temples switch on.",
        stay: "Family room near the BTS",
        stops: [
          {
            kind: "Do",
            name: "SEA LIFE Bangkok Ocean World",
            note: "Under Siam Paragon; good on a hot afternoon",
            lat: 13.7462,
            lng: 100.5348,
            time: "1:00 pm",
            hop: "BTS Skytrain to Siam",
            book: "SEA LIFE Bangkok Ocean World ticket"
          },
          {
            kind: "Do",
            name: "Dinner cruise on the river",
            note: "Book a sitting that ends by 9 pm",
            lat: 13.7265,
            lng: 100.5108,
            time: "6:30 pm",
            hop: "Taxi, 8 km. Allow 40 minutes in evening traffic.",
            book: "Bangkok dinner cruise"
          }
        ]
      },
      {
        place: "Phuket",
        title: "Fly to Phuket",
        summary: "Short flight, pool afternoon",
        text: "Kata is a one-kilometre beach, calmer than Patong and good for families. The Smart Bus runs down the west coast for 100 baht. With bags and children, book a car.",
        stay: "Kata beach resort",
        stops: [
          {
            kind: "Go",
            name: "Book a hotel transfer",
            note: "Airport to Kata is about an hour",
            lat: 8.1132,
            lng: 98.3069,
            time: "12:30 pm",
            hop: "Morning flight from Bangkok",
            book: "Phuket airport transfer Kata"
          },
          {
            kind: "See",
            name: "Kata beach",
            note: "Gentle water in the dry season (November to April)",
            lat: 7.82,
            lng: 98.2975,
            time: "4:30 pm",
            hop: "Car, 50 km, about an hour and 15 minutes"
          }
        ]
      },
      {
        place: "Phuket",
        title: "Old town and the Big Buddha",
        summary: "Colourful lanes, a hilltop view",
        text: "Walk Thalang Road and the streets around it, with shophouses from the tin-mining days. Go in the morning, stop at the Big Buddha on the way back, then swim.",
        stay: "Kata beach resort",
        stops: [
          {
            kind: "See",
            name: "Phuket old town",
            note: "Sino-Portuguese shophouses on Thalang Road",
            lat: 7.885,
            lng: 98.388,
            time: "9:00 am",
            hop: "Car, 16 km, about 30 minutes",
            book: "Phuket old town tour"
          },
          {
            kind: "See",
            name: "Big Buddha",
            note: "Covered shoulders; good views over Chalong",
            lat: 7.8276,
            lng: 98.3128,
            time: "11:30 am",
            hop: "Car, 15 km, about 30 minutes"
          }
        ]
      },
      {
        place: "Phuket",
        title: "Islands by boat",
        summary: "Phang Nga Bay on a big boat",
        text: "Steep limestone islands in calm water, among them the one from a James Bond film. Ask about life jackets in children’s sizes before you pay.",
        stay: "Kata beach resort",
        stops: [
          {
            kind: "Do",
            name: "Phang Nga Bay day trip",
            note: "Choose a larger boat with life jackets for children",
            lat: 8.2745,
            lng: 98.501,
            time: "8:00 am",
            hop: "Most trips pick you up from your hotel",
            book: "Phang Nga Bay tour from Phuket"
          }
        ]
      },
      {
        place: "Phuket",
        title: "Slow beach day",
        summary: "Pool, beach, an early night",
        text: "No plan is the plan. Kata Noi is one kilometre south, smaller and quieter. From May to October the surf can be dangerous, so follow the flags.",
        stay: "Kata beach resort",
        stops: [
          {
            kind: "See",
            name: "Kata Noi beach",
            note: "Quieter end of Kata",
            lat: 7.8075,
            lng: 98.2985,
            time: "9:30 am",
            hop: "Walk or a short ride, 1.7 km"
          },
          {
            kind: "Tip",
            name: "Watch the flags",
            note: "Red flags mean no swimming; currents are strong in the monsoon"
          }
        ]
      },
      {
        place: "Phuket",
        title: "Fly home",
        summary: "Leave three hours for the airport",
        text: "The airport is at the north end of the island and Kata is in the south, so leave early even for an afternoon flight.",
        stops: [
          {
            kind: "Go",
            name: "Phuket airport",
            note: "The drive from Kata is about an hour",
            lat: 8.1132,
            lng: 98.3069,
            time: "4 hours before your flight",
            hop: "Car, 49 km, about an hour and 15 minutes",
            book: "Kata to Phuket airport transfer"
          },
          {
            kind: "Tip",
            name: "Your next arrival card",
            note: "Each entry to Thailand needs a new one"
          }
        ]
      }
    ]
  },
  {
    slug: "chiang-mai-pai",
    title: "Chiang Mai and Pai, the slow north",
    creator: "arun-patel",
    art: "chiang-mai",
    who: "Couple",
    style: "Temples, cafés, slow days",
    route: [
      { place: "Chiang Mai", nights: 4 },
      { place: "Pai", nights: 2 }
    ],
    about: {
      title: "A slow 7-day Chiang Mai and Pai itinerary",
      text: [
        "Northern Thailand at walking pace: old temples, a mountain, good coffee, and two nights in a valley with hot days and cool evenings.",
        "Chiang Mai gets four nights, so you never need to rush a morning. Pai gets two, which is enough for the waterfall, the canyon and an evening on the walking street."
      ],
      best: "November to January",
      questions: [
        { ask: "How do you get from Chiang Mai to Pai?", answer: "By minivan, in about three hours on a road of steep bends. Choose a daytime seat and bring something for motion sickness." },
        { ask: "When is the smoky season?", answer: "From about February to April, smoke from farm fires can make the air unhealthy in the north. Choose other months." },
        { ask: "Are two nights in Pai enough?", answer: "Yes, for the main sights. Add a night if you want a day with nothing booked." },
        { ask: "What should you pack?", answer: "Clothes that cover shoulders and knees for temples, shoes with grip for the canyon, and a warm layer from November to January." }
      ]
    },
    months: [1, 11, 12],
    days: [
      {
        place: "Chiang Mai",
        title: "Land in Chiang Mai",
        summary: "An old city walk and a noodle dinner",
        text: "Chiang Mai’s old city is a square inside a moat, easy to walk. Start at Wat Chedi Luang, then find khao soi, the northern curry noodle soup, for dinner.",
        stay: "Old city guesthouse",
        stops: [
          {
            kind: "See",
            name: "Wat Chedi Luang",
            note: "The ruined chedi in the old city",
            lat: 18.7869,
            lng: 98.9865,
            time: "4:30 pm",
            hop: "Taxi from the airport, 4 km, about 15 minutes"
          },
          {
            kind: "Eat",
            name: "Khao soi for dinner",
            note: "Northern curry noodles"
          },
          {
            kind: "Tip",
            name: "Cover your shoulders",
            note: "Temples ask for covered shoulders and knees; carry a scarf"
          }
        ]
      },
      {
        place: "Chiang Mai",
        title: "Doi Suthep morning",
        summary: "The mountain temple before the heat",
        text: "The temple looks over the city from a mountainside. Go early for the view, with shoulders and knees covered. Come down to Nimman for coffee grown in the hills you just saw.",
        stay: "Old city guesthouse",
        stops: [
          {
            kind: "See",
            name: "Wat Phra That Doi Suthep",
            note: "Go early; 300-odd steps or the funicular",
            lat: 18.8049,
            lng: 98.9216,
            time: "8:00 am",
            hop: "Red shared truck from the old city, 16 km, about 35 minutes",
            book: "Doi Suthep tour Chiang Mai"
          },
          {
            kind: "Eat",
            name: "Nimman cafés",
            note: "Coffee grown in the hills around the city",
            lat: 18.799,
            lng: 98.9675,
            time: "11:00 am",
            hop: "Shared truck, 13 km, about 30 minutes"
          },
          {
            kind: "Tip",
            name: "Red songthaews",
            note: "Shared red trucks: agree the fare before you get in"
          }
        ]
      },
      {
        place: "Chiang Mai",
        title: "Elephants, the ethical way",
        summary: "A sanctuary that does not offer rides",
        text: "Choose a place with no rides and no shows, and read recent reviews first. You are back by mid-afternoon, with time for the market.",
        stay: "Old city guesthouse",
        stops: [
          {
            kind: "Do",
            name: "Elephant sanctuary half day",
            note: "Pick one with no riding and no shows",
            time: "8:00 am",
            book: "ethical elephant sanctuary Chiang Mai no riding"
          },
          {
            kind: "Eat",
            name: "Warorot market",
            note: "Sai ua sausage and northern snacks",
            lat: 18.7902,
            lng: 99.0005,
            time: "4:00 pm",
            hop: "Taxi or shared truck from the old city"
          }
        ]
      },
      {
        place: "Chiang Mai",
        title: "Temples and the night market",
        summary: "A Lanna temple, then a street market",
        text: "A slow day in the old city. On Sunday the Walking Street fills Ratchadamnoen Road from about 5 pm to 11 pm, so start this trip on a Thursday if you can.",
        stay: "Old city guesthouse",
        stops: [
          {
            kind: "See",
            name: "Wat Phra Singh",
            note: "Lanna temple in the old city",
            lat: 18.7885,
            lng: 98.9818,
            time: "4:00 pm",
            hop: "Walk from your guesthouse",
            book: "Chiang Mai cooking class"
          },
          {
            kind: "Eat",
            name: "Sunday Walking Street",
            note: "On Sundays; on other nights try the Night Bazaar",
            lat: 18.788,
            lng: 98.989,
            time: "5:30 pm",
            hop: "Walk, about 10 minutes"
          }
        ]
      },
      {
        place: "Pai",
        title: "Up the hill to Pai",
        summary: "Minivan, about three hours of curves",
        text: "The road to Pai has steep bends all the way, so pick a daytime seat and bring something for motion sickness. We do not suggest riding it on a scooter as a beginner.",
        stay: "Riverside bungalow",
        stops: [
          {
            kind: "Go",
            name: "Minivan to Pai",
            note: "Book a morning seat; take a motion sickness tablet"
          },
          {
            kind: "Eat",
            name: "Pai walking street",
            note: "Evening market on the main road",
            lat: 19.359,
            lng: 98.4405,
            time: "6:00 pm",
            hop: "Morning minivan from Chiang Mai, 129 km, about three hours"
          }
        ]
      },
      {
        place: "Pai",
        title: "Pai canyon and the falls",
        summary: "A waterfall swim, then a sunset",
        text: "Slide down the rocks at Mo Paeng, rest through the heat, then watch the sun go down from Pai Canyon. The paths there are narrow, so wear shoes with grip.",
        stay: "Riverside bungalow",
        stops: [
          {
            kind: "See",
            name: "Mo Paeng waterfall",
            note: "Natural rock slide in the dry season",
            lat: 19.3835,
            lng: 98.387,
            time: "10:00 am",
            hop: "Taxi or tour from town, 7 km, about 20 minutes",
            book: "Pai day tour waterfall canyon"
          },
          {
            kind: "See",
            name: "Pai Canyon at sunset",
            note: "Narrow ridges: wear shoes with grip",
            lat: 19.306,
            lng: 98.452,
            time: "5:00 pm",
            hop: "Taxi or tour, 14 km, about 30 minutes"
          }
        ]
      },
      {
        place: "Chiang Mai",
        title: "Back to Chiang Mai and home",
        summary: "Morning minivan to the airport",
        text: "Take a morning minivan and leave several hours between it and your flight. The bends feel shorter on the way down.",
        stops: [
          {
            kind: "Go",
            name: "Chiang Mai airport",
            note: "Take a van that arrives at least four hours before your flight",
            lat: 18.7669,
            lng: 98.9626,
            time: "8:00 am",
            hop: "Minivan from Pai, about three hours, then a short taxi"
          }
        ]
      }
    ]
  },
  {
    slug: "bangkok-food",
    title: "Bangkok food in three nights",
    creator: "ploy-suwan",
    art: "bangkok",
    who: "Friends",
    style: "Street food, markets, late nights",
    route: [
      { place: "Bangkok", nights: 3 }
    ],
    about: {
      title: "A 4-day Bangkok food itinerary for friends",
      text: [
        "Three nights built around meals. Chinatown after dark, boat noodles by the river, and two markets side by side, with just enough temples in between to earn the next plate.",
        "You keep one hotel and use trains and boats, which are cheaper and often faster than a taxi. Arrive on a Thursday or Friday so that the market day lands on a weekend."
      ],
      best: "November to February",
      questions: [
        { ask: "What time does Chinatown street food start?", answer: "Stalls on Yaowarat Road open from about 6 pm, and the street gets busy at sunset." },
        { ask: "Which days is Chatuchak market open?", answer: "The full market is open on Saturdays and Sundays. Or Tor Kor, next to it, is good on other days too." },
        { ask: "How do you get from the airport to the city?", answer: "The Airport Rail Link takes about 26 minutes to Phaya Thai and costs 45 baht. It runs from about 6 am to midnight." },
        { ask: "What should you wear to the temples?", answer: "Cover your shoulders and knees. A light scarf in your bag solves it." }
      ]
    },
    months: [1, 2, 11, 12],
    days: [
      {
        place: "Bangkok",
        title: "Chinatown at night",
        summary: "Yaowarat after dark",
        text: "Keep the first evening light and the stomach empty. Chinatown’s street food gets going at sunset, and small plates from many stalls beat one big dinner.",
        stay: "Riverside hotel",
        stops: [
          {
            kind: "Eat",
            name: "Yaowarat Road",
            note: "Stalls open from about 6 pm; go hungry",
            lat: 13.7405,
            lng: 100.51,
            time: "6:30 pm",
            hop: "MRT to Wat Mangkon, then walk",
            book: "Bangkok Chinatown food tour"
          },
          {
            kind: "Tip",
            name: "Chao Phraya Express boat",
            note: "The orange-flag boat is the cheap way along the river"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Old town and the river",
        summary: "Temples in the morning, food all day",
        text: "Temples first, while it is cool. Wat Pho costs 300 baht. Lunch is boat noodles by the pier: the bowls are small on purpose. Then cross the river for Wat Arun, the Temple of Dawn, as the light turns.",
        stay: "Riverside hotel",
        stops: [
          {
            kind: "See",
            name: "Wat Pho",
            note: "The reclining Buddha; open from 8 am",
            lat: 13.7465,
            lng: 100.493,
            time: "8:30 am",
            hop: "Taxi or river boat to Tha Tien",
            book: "Bangkok temples food tour"
          },
          {
            kind: "Eat",
            name: "Tha Tien boat noodles",
            note: "Small bowls, order three",
            lat: 13.746,
            lng: 100.4911,
            time: "11:30 am",
            hop: "Walk, about 5 minutes"
          },
          {
            kind: "See",
            name: "Wat Arun at sunset",
            note: "Cross by the ferry from Tha Tien",
            lat: 13.7437,
            lng: 100.4887,
            time: "4:30 pm",
            hop: "Small ferry from Tha Tien pier"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Markets and malls",
        summary: "Two markets, side by side",
        text: "Two markets that sit side by side: Or Tor Kor for perfect fruit and curries, then Chatuchak for everything else. Come on a Saturday or Sunday, and start before the heat.",
        stay: "Riverside hotel",
        stops: [
          {
            kind: "Eat",
            name: "Or Tor Kor market",
            note: "Fruit and curries, very clean",
            lat: 13.797,
            lng: 100.5475,
            time: "9:30 am",
            hop: "MRT to Kamphaeng Phet",
            book: "Bangkok cooking class market"
          },
          {
            kind: "See",
            name: "Chatuchak weekend market",
            note: "Saturdays and Sundays only",
            lat: 13.7999,
            lng: 100.5508,
            time: "11:00 am",
            hop: "Walk, about 10 minutes"
          },
          {
            kind: "Tip",
            name: "Use the BTS and MRT",
            note: "Trains beat traffic; tap a card or buy tokens"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Fly home",
        summary: "One last breakfast",
        text: "One last slow breakfast, then the train. The Airport Rail Link costs 45 baht and skips the traffic.",
        stops: [
          {
            kind: "Go",
            name: "Airport Rail Link",
            note: "Phaya Thai to Suvarnabhumi in about 30 minutes",
            lat: 13.7567,
            lng: 100.535,
            time: "4 hours before your flight",
            hop: "BTS Skytrain to Phaya Thai"
          }
        ]
      }
    ]
  },
  {
    slug: "bangkok-ayutthaya",
    title: "Bangkok and Ayutthaya long weekend",
    creator: "rohan-iyer",
    art: "ayutthaya",
    who: "Friends",
    style: "History on a budget",
    route: [
      { place: "Bangkok", nights: 3 }
    ],
    about: {
      title: "A 4-day Bangkok and Ayutthaya itinerary",
      text: [
        "A long weekend with street food, riverside temples and the ruins of Thailand’s old capital, all from one hotel.",
        "Ayutthaya is an easy day trip by train. You hire a bicycle at the station and ride between the ruins, then come back in time for dinner."
      ],
      best: "November to February",
      questions: [
        { ask: "Can you visit Ayutthaya in a day from Bangkok?", answer: "Yes. The train takes 80 minutes to two hours each way. Start early and check the last train back." },
        { ask: "Is a bicycle a good way to see it?", answer: "Yes. The ruins are close together and the paths are paved, but there is little shade. Bring water and a hat." },
        { ask: "How much are the main Bangkok temples?", answer: "The Grand Palace is 500 baht and Wat Pho is 300 baht." },
        { ask: "Do you need to dress for temples in Ayutthaya?", answer: "Yes. Cover shoulders and knees, even among the ruins." }
      ]
    },
    months: [1, 2, 11, 12],
    days: [
      {
        place: "Bangkok",
        title: "Land in Bangkok",
        summary: "Into the city, then street food",
        text: "From Suvarnabhumi, the Airport Rail Link runs from about 6 am to midnight and reaches Phaya Thai in about 26 minutes for 45 baht. Drop your bags, then go straight to Chinatown for dinner.",
        stay: "Budget hotel near Hua Lamphong",
        stops: [
          {
            kind: "Go",
            name: "Airport Rail Link",
            note: "Cheapest way in from Suvarnabhumi",
            lat: 13.7567,
            lng: 100.535,
            time: "3:00 pm",
            hop: "Airport Rail Link, about 26 minutes"
          },
          {
            kind: "Eat",
            name: "Chinatown dinner",
            note: "Yaowarat Road after 6 pm",
            lat: 13.7405,
            lng: 100.51,
            time: "6:30 pm",
            hop: "Taxi, 5 km. Allow 30 minutes in traffic.",
            book: "Bangkok Chinatown food tour"
          }
        ]
      },
      {
        place: "Ayutthaya",
        title: "Day trip to Ayutthaya",
        summary: "The old capital by train",
        text: "The old capital, with ruins close enough to cycle between. See the Buddha head held by tree roots at Wat Mahathat. There is little shade, so start early, and look up the last train back before you leave the station.",
        stay: "Budget hotel near Hua Lamphong",
        stops: [
          {
            kind: "Go",
            name: "Train to Ayutthaya",
            note: "80 minutes to two hours from Bangkok"
          },
          {
            kind: "Do",
            name: "Rent bicycles",
            note: "The ruins are spread out; bikes are cheap at the station",
            lat: 14.3567,
            lng: 100.5833,
            time: "9:30 am",
            hop: "Train from Bangkok, 80 minutes to two hours"
          },
          {
            kind: "See",
            name: "Wat Mahathat",
            note: "The Buddha head in the tree roots",
            lat: 14.3569,
            lng: 100.5676,
            time: "10:00 am",
            hop: "Bicycle, 5 km by road",
            book: "Ayutthaya day trip from Bangkok"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Temples and the river",
        summary: "Two temples, a ferry, a rooftop",
        text: "Start at Wat Pho when it opens, then take the small ferry from Tha Tien to Wat Arun, the Temple of Dawn. Rest through the afternoon heat and save a rooftop for the evening.",
        stay: "Budget hotel near Hua Lamphong",
        stops: [
          {
            kind: "See",
            name: "Wat Pho",
            note: "Open from 8 am",
            lat: 13.7465,
            lng: 100.493,
            time: "8:00 am",
            hop: "Taxi or MRT to Sanam Chai",
            book: "Bangkok temples tour"
          },
          {
            kind: "See",
            name: "Wat Arun",
            note: "Ferry across from Tha Tien",
            lat: 13.7437,
            lng: 100.4887,
            time: "10:00 am",
            hop: "Walk to Tha Tien, then a small ferry across"
          }
        ]
      },
      {
        place: "Bangkok",
        title: "Fly home",
        summary: "Morning market, then the airport",
        text: "Take a slow breakfast and leave early for the airport. Flying late? The floating markets at Damnoen Saduak run in the morning.",
        stops: [
          {
            kind: "Tip",
            name: "Leave three hours",
            note: "Traffic to the airport can be slow in the morning",
            book: "Bangkok floating market tour"
          }
        ]
      }
    ]
  }
];
