/**
 * Travel guides. Facts come from the sources listed on each one, never from
 * memory: check them again when you change a guide, and move `checkedOn`.
 *
 * A guide is a draft until a person has read it and set `reviewedOn`. Drafts
 * show in development and on preview deployments, never on the live site.
 */
export type GuideLink = {
  /** Partner key in travelhues-api, `src/partners/partner-links.ts`. */
  partner: "klook" | "getyourguide" | "viator" | "booking" | "airalo" | "bookmyforex";
  /** What opens, and on whose site. */
  label: string;
  on: string;
  destination: string;
  place?: string;
  words?: string;
};

export type Guide = {
  slug: string;
  group: string;
  title: string;
  summary: string;
  /** yyyy-mm-dd */
  checkedOn: string;
  /** yyyy-mm-dd, empty while it is a draft. */
  reviewedOn: string;
  sections: { title: string; text?: string; list?: string[] }[];
  links: GuideLink[];
  sources: { label: string; url: string }[];
};

const checked = { checkedOn: "2026-12-22", reviewedOn: "" };
const wiki = (page: string, label: string) => ({
  label: `Wikivoyage: ${label}`,
  url: `https://en.wikivoyage.org/wiki/${page}`,
});
const ukAdvice = {
  label: "UK government travel advice: Thailand",
  url: "https://www.gov.uk/foreign-travel-advice/thailand",
};

const guides: Guide[] = [
  {
    ...checked,
    slug: "thailand-entry-indian-passport",
    group: "Before you go",
    title: "Entering Thailand on an Indian passport",
    summary: "No visa for a holiday of up to 30 days, and one free form in the three days before you land.",
    checkedOn: "2026-12-21",
    sections: [
      {
        title: "The visa",
        list: [
          "Indian passport holders can visit for tourism without a visa for up to 30 days. Until 15 September 2026 it was 60 days, so older articles are wrong.",
          "Count both the day you land and the day you leave.",
          "Staying longer? Apply for a tourist e-Visa on the official site before you fly.",
          "An immigration office in Thailand can add up to 30 days. The officer decides, so do not plan on it.",
        ],
      },
      {
        title: "The arrival card",
        list: [
          "Everyone files a Thailand Digital Arrival Card (TDAC), children included.",
          "It opens three days before you land. It is free, so leave any site that asks for money.",
          "Have your passport, flight number and the address of your first stay ready.",
          "Keep the QR code on your phone. If you leave Thailand and come back, file it again.",
        ],
      },
      {
        title: "What an officer may ask for",
        list: [
          "A passport valid for at least six months from the day you land.",
          "Your ticket out of Thailand and your first hotel booking.",
          "Proof of money: 20,000 baht for one person or 40,000 baht for a family. A bank statement on your phone helps.",
        ],
      },
    ],
    links: [
      { partner: "airalo", label: "An eSIM for Thailand", on: "Airalo", destination: "Thailand" },
    ],
    sources: [
      { label: "Royal Thai Embassy, New Delhi: visa exemption", url: "https://newdelhi.thaiembassy.org/en/visa-exemption-en/" },
      { label: "Thailand Digital Arrival Card (official)", url: "https://tdac.immigration.go.th" },
      { label: "Thai e-Visa (official)", url: "https://www.thaievisa.go.th" },
    ],
  },
  {
    ...checked,
    slug: "when-to-visit-thailand",
    group: "Before you go",
    title: "When to go to Thailand, and to which coast",
    summary: "The two coasts have their rain at different times. Pick the coast by the month and you can swim almost all year.",
    sections: [
      {
        title: "Phuket, Krabi and Phi Phi",
        list: [
          "The calmest sea is from December to March.",
          "From May to October the monsoon brings rain, surf and strong currents. Swimming can be dangerous, so follow the flags.",
          "In Ao Nang, near Krabi, many places close or cut their hours outside November to April.",
        ],
      },
      {
        title: "Koh Samui, Koh Phangan and Koh Tao",
        list: [
          "Koh Samui stays fairly dry from April to September, when most of the country has its monsoon.",
          "Its wet months are October to December.",
          "January and February are dry and slightly cooler.",
        ],
      },
      {
        title: "Chiang Mai and the north",
        list: [
          "From about February to April, farm fires fill the air with smoke. It can reach unhealthy levels and hide the mountains.",
          "Travelling with a child, an older parent or someone with asthma? Choose other months.",
        ],
      },
      {
        title: "In short",
        list: [
          "December to March: either coast, with the west at its best.",
          "April to September: Koh Samui and its neighbours.",
          "October and November: Bangkok and the north rather than an island.",
        ],
      },
    ],
    links: [],
    sources: [
      wiki("Phuket", "Phuket"),
      wiki("Ao_Nang", "Ao Nang"),
      wiki("Ko_Samui", "Ko Samui"),
      wiki("Chiang_Mai", "Chiang Mai"),
    ],
  },
  {
    ...checked,
    slug: "money-for-thailand-from-india",
    group: "Before you go",
    title: "Taking money from India to Thailand",
    summary: "Some baht in cash, the rest on a card, and one limit on foreign notes to know before you buy.",
    sections: [
      {
        title: "How much cash you can buy",
        list: [
          "For a trip to Thailand you can buy foreign notes and coins worth up to 3,000 US dollars per visit.",
          "The rest can go on a forex card.",
          "Ask your bank or dealer about the tax collected on foreign exchange before you buy a large amount. The rules changed in 2026.",
        ],
      },
      {
        title: "Where you need it",
        list: [
          "Street food, markets, tuk-tuks and small boats take cash first.",
          "Keep some aside for entry tickets: the Grand Palace is 500 baht and Wat Pho 300 baht for each foreign visitor.",
          "An officer may ask you to show money when you land: 20,000 baht for one person or 40,000 baht for a family.",
        ],
      },
      {
        title: "A simple way to plan it",
        list: [
          "Pick an amount for each person for each day, for food, getting around and tickets.",
          "Multiply it by days and people. Take a part in cash and load the rest on a card.",
          "Carry a second card from another bank, and keep it apart from the first.",
          "Never leave your passport as a deposit for a scooter or jet ski. Offer cash or a copy.",
        ],
      },
    ],
    links: [
      { partner: "bookmyforex", label: "Forex card and cash", on: "BookMyForex", destination: "Thailand" },
    ],
    sources: [
      { label: "Reserve Bank of India: questions on foreign exchange for travel", url: "https://www.rbi.org.in/scripts/faqview.aspx?id=66" },
      { label: "Royal Thai Embassy, New Delhi", url: "https://newdelhi.thaiembassy.org/en/visa-exemption-en/" },
      { label: "The Grand Palace (official)", url: "https://www.royalgrandpalace.th/en/home" },
      { label: "Wat Pho (official)", url: "https://www.watpho.com/en/home" },
      ukAdvice,
    ],
  },
  {
    ...checked,
    slug: "thailand-rules-worth-knowing",
    group: "Before you go",
    title: "Thai rules that catch visitors out",
    summary: "Vapes, scooters, alcohol hours and a few others that can cost you money or your insurance.",
    sections: [
      {
        title: "Leave the vape at home",
        text: "It is illegal to have or use a vape, an e-cigarette or its liquid in Thailand. You can lose it, be fined, usually 5,000 to 30,000 baht, or be held. You may bring up to 200 cigarettes. Smoking in public can cost up to 5,000 baht.",
      },
      {
        title: "Scooters",
        list: [
          "You need a licence that is valid for motorcycles in Thailand. Without one, your travel insurance may not pay after an accident.",
          "A helmet is the law.",
          "Many scooters for hire in tourist areas are not registered for the road. Ask to see the papers.",
          "Do not hand over your passport as a deposit.",
        ],
      },
      {
        title: "Alcohol",
        list: [
          "Shops may not sell it between midnight and 11 am. Licensed hotels, entertainment venues and international airports are exempt.",
          "Do not leave a drink alone, and be careful with cheap spirits: methanol poisoning has killed people.",
        ],
      },
      {
        title: "Respect",
        list: [
          "Criticising the royal family is a crime.",
          "Cover shoulders and knees in temples, and take your shoes off where others do.",
          "Carry a photo of your passport page. Police can ask for the passport itself within 24 hours.",
        ],
      },
    ],
    links: [],
    sources: [ukAdvice],
  },
  {
    ...checked,
    slug: "bangkok-two-days",
    group: "Bangkok and around",
    title: "Bangkok: your first two days",
    summary: "From the airport by train, the old city in the morning, and food in Chinatown at night.",
    sections: [
      {
        title: "From Suvarnabhumi airport",
        list: [
          "The Airport Rail Link runs from about 6 am to midnight, every 10 to 13 minutes.",
          "It takes about 26 minutes to Phaya Thai and costs 45 baht. Change there to the BTS Skytrain.",
          "With a lot of luggage, or late at night, take a metered taxi from the official queue.",
        ],
      },
      {
        title: "Day 1: the old city",
        list: [
          "Be at the Grand Palace when it opens at 8:30 am. Tickets are 500 baht and are sold until 3:30 pm. Wat Phra Kaew, the temple of the Emerald Buddha, is included.",
          "Cover your shoulders and knees, or you may not get in.",
          "Walk on to Wat Pho for the reclining Buddha. The ticket is 300 baht.",
          "Rest in the afternoon heat, then take a boat on the Chao Phraya as the light goes.",
          "Finish with street food in Chinatown.",
        ],
      },
      {
        title: "Day 2: choose one",
        list: [
          "A floating market, if it is the right day of the week.",
          "Ayutthaya, the old capital, by train.",
          "Slow: a market in the morning, a massage, and a rooftop at sunset.",
        ],
      },
    ],
    links: [
      { partner: "klook", label: "Tours and tickets in Bangkok", on: "Klook", destination: "Thailand", place: "Bangkok", words: "things to do" },
      { partner: "getyourguide", label: "Guided walks and boats", on: "GetYourGuide", destination: "Thailand", place: "Bangkok" },
      { partner: "booking", label: "Places to stay in Bangkok", on: "Booking.com", destination: "Thailand", place: "Bangkok" },
    ],
    sources: [
      { label: "The Grand Palace (official)", url: "https://www.royalgrandpalace.th/en/home" },
      { label: "Wat Pho (official)", url: "https://www.watpho.com/en/home" },
      wiki("Bangkok", "Bangkok"),
    ],
  },
  {
    ...checked,
    slug: "floating-markets-near-bangkok",
    group: "Bangkok and around",
    title: "Which floating market, on which day",
    summary: "Damnoen Saduak in the morning, Amphawa in the afternoon at the weekend, and both in one day if you start early.",
    sections: [
      {
        title: "Damnoen Saduak",
        list: [
          "The famous one, with boats full of fruit. It is a morning market and is over by about noon.",
          "It is west of Bangkok, so leave early or stay the night nearby.",
        ],
      },
      {
        title: "Amphawa",
        list: [
          "Open from Friday to Sunday only, in the afternoon and evening.",
          "Popular with people from Bangkok, with old wooden houses along the canal.",
          "Rooms sell out at the weekend. Book at least a week ahead if you want to stay.",
        ],
      },
      {
        title: "Both in one day",
        text: "On a Friday, Saturday or Sunday, see Damnoen Saduak in the morning and Amphawa in the afternoon. The two are close enough for a single trip.",
      },
      {
        title: "Good to know",
        list: [
          "Websites do not agree on the exact hours. Ask your hotel or your guide the day before.",
          "Agree on the price of a boat before you get in.",
          "Bring small notes.",
        ],
      },
    ],
    links: [
      { partner: "klook", label: "Floating market trips", on: "Klook", destination: "Thailand", place: "Bangkok", words: "floating market" },
      { partner: "viator", label: "Floating market tours", on: "Viator", destination: "Thailand", place: "Bangkok", words: "floating market" },
    ],
    sources: [wiki("Damnoen_Saduak", "Damnoen Saduak"), wiki("Amphawa", "Amphawa")],
  },
  {
    ...checked,
    slug: "ayutthaya-day-trip",
    group: "Bangkok and around",
    title: "Ayutthaya in a day from Bangkok",
    summary: "The ruins of the old capital are about 85 km north of the city. Take the train and hire a bicycle.",
    sections: [
      {
        title: "Getting there",
        list: [
          "Trains run through the day and take about 80 minutes to 2 hours. Faster ones cost more.",
          "The station is across the river from the ruins. Walk down the small street opposite and take the ferry, which costs a few baht.",
        ],
      },
      {
        title: "Around the ruins",
        list: [
          "A bicycle is the nicest way: the paths are paved and the temples are close together. Check the brakes and tyres first.",
          "Most of the ruins are in the north-west of the old island.",
          "See Wat Mahathat for the Buddha head held by tree roots, and Wat Chaiwatthanaram by the river late in the day.",
        ],
      },
      {
        title: "A little history",
        text: "Ayutthaya was founded around 1350 and became the second capital of Siam. It takes its name from Ayodhya in India.",
      },
      {
        title: "Good to know",
        list: [
          "There is little shade. Bring water and a hat, and start early.",
          "Dress as you would for a temple, even among ruins.",
          "Look up the last train back before you leave the station.",
        ],
      },
    ],
    links: [
      { partner: "getyourguide", label: "Ayutthaya day trips", on: "GetYourGuide", destination: "Thailand", place: "Ayutthaya" },
      { partner: "klook", label: "Ayutthaya tours from Bangkok", on: "Klook", destination: "Thailand", place: "Ayutthaya", words: "day trip" },
    ],
    sources: [wiki("Ayutthaya", "Ayutthaya")],
  },
  {
    ...checked,
    slug: "chiang-mai-three-days",
    group: "North",
    title: "Chiang Mai in three days",
    summary: "Old temples, a mountain above the city, and a Sunday market worth planning around.",
    sections: [
      {
        title: "Day 1: inside the old walls",
        list: [
          "Walk between the temples of the old city, starting with Wat Chedi Luang.",
          "Eat khao soi, the northern curry noodle soup.",
        ],
      },
      {
        title: "Day 2: the mountain",
        list: [
          "Wat Phra That Doi Suthep looks over the city from a mountainside 13 km away. Red shared trucks, called songthaew, go up.",
          "Go early for the view and fewer people. Cover shoulders and knees.",
        ],
      },
      {
        title: "Day 3: choose one",
        list: [
          "A cooking class, or the umbrella makers of Bo Sang.",
          "Elephants: choose a place with no riding and no shows, and read recent reviews first.",
        ],
      },
      {
        title: "If you can, be there on a Sunday",
        list: [
          "The Sunday Walking Street fills Ratchadamnoen Road from about 5 pm to 11 pm.",
          "A smaller market runs on Saturday evenings near Chiang Mai Gate.",
        ],
      },
      {
        title: "When not to go",
        text: "From about February to April, smoke from farm fires can make the air unhealthy.",
      },
    ],
    links: [
      { partner: "klook", label: "Cooking classes in Chiang Mai", on: "Klook", destination: "Thailand", place: "Chiang Mai", words: "cooking class" },
      { partner: "getyourguide", label: "Tours in Chiang Mai", on: "GetYourGuide", destination: "Thailand", place: "Chiang Mai" },
      { partner: "booking", label: "Places to stay in Chiang Mai", on: "Booking.com", destination: "Thailand", place: "Chiang Mai" },
    ],
    sources: [wiki("Chiang_Mai", "Chiang Mai")],
  },
  {
    ...checked,
    slug: "krabi-ao-nang-railay",
    group: "Islands and beaches",
    title: "Krabi: stay in Ao Nang, go to Railay by boat",
    summary: "Railay is on the mainland, but cliffs cut it off. The only way in is a short ride on a longtail boat.",
    sections: [
      {
        title: "Where to stay",
        list: [
          "Ao Nang has the most hotels, food and boats. It is about 15 km from Krabi Town.",
          "Railay is quieter once the day visitors have left, and costs more.",
        ],
      },
      {
        title: "Getting to Railay",
        list: [
          "Longtail boats leave Ao Nang when they are full, and take about 10 minutes. The usual price is 100 baht each, with at least 8 people.",
          "You walk through shallow water to board, so wear shorts and carry little.",
          "From May to October the sea can be rough. Boats from Ao Nammao are the better choice then.",
        ],
      },
      {
        title: "At Railay",
        list: [
          "The west side has the white sand and the sunset. The east side is mangrove, and is where many boats land.",
          "Phra Nang beach, at the tip, is the prettiest and the busiest.",
          "The cliffs are known for rock climbing, with schools for beginners.",
        ],
      },
      {
        title: "Best months",
        text: "The season is about November to April. In the other months many places in Ao Nang close, and prices fall.",
      },
    ],
    links: [
      { partner: "klook", label: "Island trips from Krabi", on: "Klook", destination: "Thailand", place: "Krabi", words: "island tour" },
      { partner: "getyourguide", label: "Tours in Krabi", on: "GetYourGuide", destination: "Thailand", place: "Krabi" },
      { partner: "booking", label: "Places to stay in Krabi", on: "Booking.com", destination: "Thailand", place: "Krabi" },
    ],
    sources: [wiki("Rai_Leh", "Rai Leh"), wiki("Ao_Nang", "Ao Nang")],
  },
  {
    ...checked,
    slug: "phi-phi-maya-bay",
    group: "Islands and beaches",
    title: "Phi Phi and Maya Bay: closed for two months a year",
    summary: "Maya Bay shuts every August and September, and you cannot swim there. Here is how to still enjoy it.",
    sections: [
      {
        title: "The rules at Maya Bay",
        list: [
          "The bay closes every August and September so the beach and reef can recover. It last reopened on 1 October 2026.",
          "Swimming in the bay is not allowed.",
          "The sea decides too. Look at the park’s latest notice, and ask your boat what happens if you cannot land.",
        ],
      },
      {
        title: "Go early",
        text: "Speedboats from Phuket start arriving at about 9 am. Sleep on Phi Phi and take a boat that gets there before 8 am.",
      },
      {
        title: "Where you can swim",
        text: "Choose a boat trip that also stops for snorkelling around the islands, and ask which stops before you pay.",
      },
      {
        title: "Getting to Phi Phi",
        text: "Ferries come from both Krabi and Phuket. Allow one to two hours on the water, and a spare day before your flight home in the rainy months.",
      },
    ],
    links: [
      { partner: "klook", label: "Phi Phi boat trips", on: "Klook", destination: "Thailand", place: "Phi Phi", words: "island tour" },
      { partner: "viator", label: "Phi Phi and Maya Bay tours", on: "Viator", destination: "Thailand", place: "Phi Phi", words: "Maya Bay" },
      { partner: "booking", label: "Places to stay on Phi Phi", on: "Booking.com", destination: "Thailand", place: "Phi Phi" },
    ],
    sources: [
      { label: "Time Out Bangkok: Maya Bay reopens, September 2026", url: "https://www.timeout.com/bangkok/news/thailand-famous-maya-bay-reopens-092926" },
      wiki("Ko_Phi_Phi", "Ko Phi Phi"),
    ],
  },
  {
    ...checked,
    slug: "koh-samui-phangan-tao",
    group: "Islands and beaches",
    title: "Koh Samui, Koh Phangan or Koh Tao?",
    summary: "Three islands in a row, each a ferry ride apart: one for families, one for quiet bays and parties, one for diving.",
    sections: [
      {
        title: "Koh Samui: the easy one",
        list: [
          "The second biggest island in Thailand, with its own airport.",
          "Good base for a boat day in Ang Thong marine park, with its many small, empty islands.",
          "Bophut has the Fisherman’s Village, and Mae Nam is a quieter beach.",
        ],
      },
      {
        title: "Koh Phangan: two islands in one",
        list: [
          "Haad Rin has the Full Moon Party. Rooms and ferries fill up around it, so book early or avoid those dates.",
          "The rest of the island is calm. The sea is best for swimming from December to March.",
        ],
      },
      {
        title: "Koh Tao: learn to dive",
        list: [
          "Small, with a dive school at every turn, few currents, and many people doing their first course.",
          "Avoid November: the sea is rough and you see very little under water.",
          "Pick a school by safety, group size and recent reviews, not by the lowest price.",
        ],
      },
      {
        title: "Which months",
        text: "Koh Samui is fairly dry from April to September, wet from October to December, and dry and a little cooler in January and February.",
      },
    ],
    links: [
      { partner: "klook", label: "Ang Thong marine park trips", on: "Klook", destination: "Thailand", place: "Koh Samui", words: "Ang Thong marine park" },
      { partner: "viator", label: "Diving on Koh Tao", on: "Viator", destination: "Thailand", place: "Koh Tao", words: "diving" },
      { partner: "booking", label: "Places to stay on Koh Samui", on: "Booking.com", destination: "Thailand", place: "Koh Samui" },
    ],
    sources: [wiki("Ko_Samui", "Ko Samui"), wiki("Ko_Pha_Ngan", "Ko Pha-ngan"), wiki("Ko_Tao", "Ko Tao")],
  },
  {
    ...checked,
    slug: "hanoi-ninh-binh",
    group: "Vietnam",
    title: "Hanoi with a night in Ninh Binh",
    summary: "The Old Quarter first, then rivers and limestone hills about two hours south of the city.",
    sections: [
      {
        title: "Hanoi",
        list: [
          "Stay in or near the Old Quarter, the narrow streets north of Hoan Kiem Lake.",
          "Walk around the lake early, while the city is still cool.",
          "Autumn has the most pleasant weather. Around the Tet new year, many shops and kitchens close for days.",
        ],
      },
      {
        title: "Ninh Binh",
        list: [
          "People call it Ha Long Bay on land: steep limestone hills, rice fields and rivers that run through caves.",
          "Buses from Hanoi take about one and a half to two and a half hours.",
          "Stay in Tam Coc or Trang An, not in the city.",
          "Take a rowing boat in the morning or late afternoon, when it is cooler and the tour buses are gone.",
          "Trang An is a UNESCO World Heritage site.",
        ],
      },
      {
        title: "Your visa",
        text: "Indian passport holders need a visa for Vietnam. Apply on the official e-visa site, evisa.gov.vn, and check the fee and the time it takes there.",
      },
    ],
    links: [
      { partner: "getyourguide", label: "Tours from Hanoi", on: "GetYourGuide", destination: "Vietnam", place: "Hanoi" },
      { partner: "klook", label: "Ninh Binh day trips", on: "Klook", destination: "Vietnam", words: "Ninh Binh day trip" },
      { partner: "airalo", label: "An eSIM for Vietnam", on: "Airalo", destination: "Vietnam" },
    ],
    sources: [
      wiki("Hanoi", "Hanoi"),
      wiki("Ninh_Binh", "Ninh Binh"),
      { label: "Vietnam e-visa (official)", url: "https://evisa.gov.vn/" },
    ],
  },
  {
    ...checked,
    slug: "hoi-an",
    group: "Vietnam",
    title: "Hoi An: lanterns, tailors and one month to avoid",
    summary: "A small old town near Da Nang that is at its best after dark. It often floods in November.",
    sections: [
      {
        title: "Getting there",
        text: "Hoi An has no airport. Fly to Da Nang, about 30 km away, and take a car.",
      },
      {
        title: "The old town",
        list: [
          "It is a UNESCO World Heritage site. Walking in is free, and one ticket lets you into five of the old houses and halls.",
          "Come back in the evening, when silk lanterns light the river front.",
          "Lantern boats are short and crowded on busy nights. Agree on the price first, and ask for life jackets.",
        ],
      },
      {
        title: "More to do",
        list: [
          "Have clothes made. Allow two or three days so there is time for a second fitting.",
          "Take a half-day trip to the ruins of My Son, early to avoid the heat.",
          "Cycle to the beach.",
        ],
      },
      {
        title: "Avoid November if you can",
        text: "The river often floods the old town that month. If you do go then, book a hotel away from the river.",
      },
    ],
    links: [
      { partner: "klook", label: "My Son and lantern tours", on: "Klook", destination: "Vietnam", place: "Hoi An", words: "My Son" },
      { partner: "getyourguide", label: "Tours in Hoi An", on: "GetYourGuide", destination: "Vietnam", place: "Hoi An" },
      { partner: "booking", label: "Places to stay in Hoi An", on: "Booking.com", destination: "Vietnam", place: "Hoi An" },
    ],
    sources: [wiki("Hoi_An", "Hoi An")],
  },
];

/** What this site may show: everything while we work on it, only reviewed guides when it is live. */
export function publicGuides() {
  return process.env.VERCEL_ENV === "production" ? guides.filter((guide) => guide.reviewedOn) : guides;
}
