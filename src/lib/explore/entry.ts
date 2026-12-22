import type { EntryCard } from "@/lib/explore/types";

/**
 * What to sort out before a trip. Thailand is not here: its rules come from the API
 * (`entry-rules.ts` in travelhues-api), the same ones the phone app shows. For the
 * others we have no checked visa rules, so the first card sends people to the
 * official site.
 */
export const writtenEntry: Record<string, EntryCard[]> = {
  Japan: [
    {
      title: "Visa for Japan",
      sub: "Check before you book flights",
      steps: ["Rules depend on your passport and can change.", "Use the official site, and allow a few weeks if you need to apply."],
      link: { url: "https://www.mofa.go.jp/j_info/visit/visa/index.html", label: "Japan’s foreign ministry" }
    },
    {
      title: "Passport valid for 6 months",
      sub: "A common rule, so check it early",
      steps: ["Check every passport, children’s too. Renew before you book flights."],
      link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" }
    },
    {
      title: "Return ticket and first hotel",
      sub: "Keep both ready at immigration",
      steps: ["Save them on your phone so they open without internet."]
    },
    {
      title: "Trains and cards",
      sub: "A transit card saves time",
      steps: ["Tap a Suica or Pasmo card on trains and buses.", "Carry some cash for small restaurants and temples."]
    },
    {
      title: "Temple manners",
      sub: "Small things that matter",
      steps: ["Take your shoes off where you see others do it.", "Ask before you photograph people, above all in Gion."]
    },
    {
      title: "Travel insurance",
      sub: "Worth having on any trip abroad",
      steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as diving or scooters."]
    }
  ],
  Vietnam: [
    {
      title: "Visa for Vietnam",
      sub: "Check before you book flights",
      steps: ["Rules depend on your passport and can change.", "Use the official site, and allow a few weeks if you need to apply."],
      link: { url: "https://evisa.gov.vn", label: "Vietnam’s official e-Visa site" }
    },
    {
      title: "Passport valid for 6 months",
      sub: "A common rule, so check it early",
      steps: ["Check every passport, children’s too. Renew before you book flights."],
      link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" }
    },
    {
      title: "Return ticket and first hotel",
      sub: "Keep both ready at immigration",
      steps: ["Save them on your phone so they open without internet."]
    },
    {
      title: "Cash and SIM",
      sub: "Useful from the first hour",
      steps: ["Small places take only cash.", "An eSIM works as soon as you land."]
    },
    {
      title: "Temple clothes",
      sub: "Shoulders and knees covered",
      steps: ["This applies at the mausoleum too."]
    },
    {
      title: "Travel insurance",
      sub: "Worth having on any trip abroad",
      steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as diving or scooters."]
    }
  ],
  Bali: [
    {
      title: "Visa for Indonesia",
      sub: "Check before you book flights",
      steps: ["Rules depend on your passport and can change.", "Use the official site, and allow a few weeks if you need to apply."],
      link: { url: "https://evisa.imigrasi.go.id", label: "Indonesia’s official e-Visa site" }
    },
    {
      title: "Bali tourist levy",
      sub: "For foreign visitors",
      steps: ["Check the amount and pay on the official site.", "Keep the receipt on your phone."],
      link: { url: "https://lovebali.baliprov.go.id", label: "Love Bali, the official site" }
    },
    {
      title: "Passport valid for 6 months",
      sub: "A common rule, so check it early",
      steps: ["Check every passport, children’s too. Renew before you book flights."],
      link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" }
    },
    {
      title: "Return ticket and first hotel",
      sub: "Keep both ready at immigration",
      steps: ["Save them on your phone so they open without internet."]
    },
    {
      title: "Temple clothes",
      sub: "Bring a sarong",
      steps: ["Cover your legs, and your shoulders too.", "Watch your glasses and phone around the monkeys."]
    },
    {
      title: "Travel insurance",
      sub: "Worth having on any trip abroad",
      steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as diving or scooters."]
    }
  ],
  Kerala: [
    {
      title: "No visa for Indian travellers",
      sub: "A trip inside India",
      steps: ["Carry a government photo ID for every adult, for flights and hotel check-in."]
    },
    {
      title: "Visiting from abroad?",
      sub: "Apply before you fly",
      steps: ["Use the official Indian e-Visa site."],
      link: { url: "https://indianvisaonline.gov.in/evisa/", label: "Official e-Visa site" }
    },
    {
      title: "Hill roads",
      sub: "Two long drives",
      steps: ["Carry something for motion sickness.", "Avoid driving in the hills after dark."]
    },
    {
      title: "Cash and cards",
      sub: "Cards work in most hotels",
      steps: ["Keep cash for autos, boats and small stalls."]
    },
    {
      title: "Temple clothes",
      sub: "Dress modestly",
      steps: ["Some temples ask for particular clothing, and some admit only Hindus. Ask before you go."]
    },
    {
      title: "Rain",
      sub: "June to September is monsoon",
      steps: ["Leave spare time on hill roads."]
    }
  ],
  Nepal: [
    { title: "Entry rules for Nepal", sub: "Check before you book flights", steps: ["Rules depend on your passport and can change.", "Use the official site, and allow time if you need to apply."], link: { url: "https://nepaliport.immigration.gov.np", label: "Nepal’s Department of Immigration" } },
    { title: "Passport valid for 6 months", sub: "A common rule, so check it early", steps: ["Check every passport, children’s too. Renew before you book flights."], link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" } },
    { title: "Hill roads and flights", sub: "Leave spare time", steps: ["Rain and cloud delay roads and mountain flights, above all from June to August.", "Do not put your flight home on the same day as a long bus ride."] },
    { title: "Temple manners", sub: "Small things that matter", steps: ["Walk around stupas clockwise.", "Take off your shoes where you see others do it, and ask before you photograph people."] },
    { title: "Cash and SIM", sub: "Useful from the first hour", steps: ["Small places often take only cash.", "Buy a SIM or an eSIM so that maps work when you land."] },
    { title: "Travel insurance", sub: "Worth having on any trip abroad", steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as trekking or scooters."] }
  ],
  Malaysia: [
    { title: "Entry rules for Malaysia", sub: "Check before you book flights", steps: ["Rules depend on your passport and can change.", "Use the official site, and allow time if you need to apply."], link: { url: "https://imigresen-online.imi.gov.my/mdac/main", label: "Malaysia Digital Arrival Card, the official site" } },
    { title: "Passport valid for 6 months", sub: "A common rule, so check it early", steps: ["Check every passport, children’s too. Renew before you book flights."], link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" } },
    { title: "Return ticket and first hotel", sub: "Keep both ready at immigration", steps: ["Save them on your phone so they open without internet."] },
    { title: "Temples and mosques", sub: "Shoulders and knees covered", steps: ["Carry a light scarf.", "Some mosques lend robes. Check the visiting hours first."] },
    { title: "Cash and SIM", sub: "Useful from the first hour", steps: ["Small places often take only cash.", "Buy a SIM or an eSIM so that maps work when you land."] },
    { title: "Travel insurance", sub: "Worth having on any trip abroad", steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as trekking or scooters."] }
  ],
  Rajasthan: [
    { title: "No visa for Indian travellers", sub: "A trip inside India", steps: ["Carry a government photo ID for every adult, for flights and hotel check-in."] },
    { title: "Visiting from abroad?", sub: "Apply before you fly", steps: ["Use the official Indian e-Visa site."], link: { url: "https://indianvisaonline.gov.in/evisa/", label: "Official e-Visa site" } },
    { title: "Heat", sub: "April to June is very hot", steps: ["See forts early, and rest from noon to four.", "Carry water and a hat all year."] },
    { title: "Cash and cards", sub: "Cards work in most hotels", steps: ["Keep cash for autos and small stalls."] }
  ],
  Kazakhstan: [
    { title: "Entry rules for Kazakhstan", sub: "Check before you book flights", steps: ["Rules depend on your passport and can change.", "Use the official site, and allow time if you need to apply."], link: { url: "https://www.vmp.gov.kz/en", label: "Kazakhstan’s official visa and migration site" } },
    { title: "Passport valid for 6 months", sub: "A common rule, so check it early", steps: ["Check every passport, children’s too. Renew before you book flights."], link: { url: "https://www.passportindia.gov.in", label: "Passport Seva" } },
    { title: "Return ticket and first hotel", sub: "Keep both ready at immigration", steps: ["Save them on your phone so they open without internet."] },
    { title: "Mountain weather", sub: "Cold even on a sunny day", steps: ["Carry a warm layer for Medeu, Shymbulak and the lake.", "Roads to the lake can close. Ask the day before."] },
    { title: "Cash and SIM", sub: "Useful from the first hour", steps: ["Small places often take only cash.", "Buy a SIM or an eSIM so that maps work when you land."] },
    { title: "Travel insurance", sub: "Worth having on any trip abroad", steps: ["Hospital bills abroad are expensive.", "Check that it covers what you plan to do, such as trekking or scooters."] }
  ]
};
