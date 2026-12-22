/**
 * More about the open stop of each day in our written trips, by "slug/day". Facts
 * come from Wikipedia and Wikivoyage, read on 22 December 2026. Prices and opening
 * hours are left out because they change. The advice is ours.
 */
export const stopNotes: Record<string, { about: string[]; tips: string[] }> = {
  "tokyo-kyoto/1": {
    about: [
      "Two pockets of old Shinjuku are made for a first night. Omoide Yokocho, on the west side of the tracks, is a small alley filled with yakitori counters. Golden Gai, in Kabukicho, is six narrow alleys with more than 200 tiny bars and places to eat.",
      "Most counters have only a handful of seats, so expect to sit close, eat a few skewers and move on to the next door.",
    ],
    tips: ["Taking photos or video in the Golden Gai alleys needs permission.", "Go as two or three people. Big groups do not fit.", "Some bars have very steep stairs."],
  },
  "tokyo-kyoto/2": {
    about: [
      "Senso-ji is Tokyo’s oldest established temple, dedicated to Kannon, the bodhisattva of compassion. You enter through the great Kaminarimon gate and walk up to the main hall, with a five-storey pagoda beside it.",
      "The temple was destroyed in an air raid in March 1945 and rebuilt afterwards. More than 30 million people come every year, which is why this trip gets you there early.",
    ],
    tips: ["Arrive before the shops open for the quietest walk to the hall.", "It is an active temple, so keep your voice low inside.", "The rest of Asakusa is good for a slow breakfast."],
  },
  "tokyo-kyoto/3": {
    about: [
      "The Tokaido Shinkansen opened in 1964 between Tokyo and Shin-Osaka and was the world’s first high-speed railway. The ride to Kyoto takes about two hours and ten minutes on the fastest trains.",
      "It is a sight as much as a transfer: on a clear day, Mount Fuji slides past the window in the first hour.",
    ],
    tips: ["Sit on the right for Mount Fuji.", "Buy something to eat before you board. It is part of the fun.", "Check the rules for large suitcases when you book."],
  },
  "tokyo-kyoto/4": {
    about: [
      "Fushimi Inari-taisha is the head shrine of Inari, long prayed to for rice. It was founded in 711 and sits at the foot of a 233-metre mountain that shares its name.",
      "Rows of red gates cover the trails, which run for about four kilometres past many smaller shrines. Walking up takes around two hours, and you can turn back whenever you like.",
    ],
    tips: ["Come at sunrise, or keep climbing: most people stop at the first gates.", "Wear proper shoes and carry water.", "Bus 5 has two directions. Take the South bus."],
  },
  "tokyo-kyoto/5": {
    about: [
      "Arashiyama sits on the western edge of Kyoto, with a mountain of the same name across the river. The bamboo stands so tall and thick that only a few rays of sun reach the path.",
      "The path itself is free. The entrance is just south of the railway tracks, at the top of the main road north from the Randen tram terminal.",
    ],
    tips: ["Do not wait until the afternoon: the grove gets dark.", "You do not need a Tenryu-ji ticket to walk the path.", "Nonomiya, a small shrine, is hidden inside the grove."],
  },
  "tokyo-kyoto/6": {
    about: ["The Haruka is a limited express train that runs straight from Kyoto station to Kansai airport. It takes about 75 to 80 minutes, with no change on the way."],
    tips: ["You can choose a reserved seat or an open one.", "Look up discounts for visitors before you buy a full ticket.", "Kansai airport is in Osaka Prefecture, so do not book a flight from Tokyo by mistake."],
  },
  "ubud-uluwatu/1": {
    about: ["Ngurah Rai is Bali’s only airport for scheduled flights. Ubud is inland, about 35 km away, and the last part of the road is slow.", "Booking a car before you land means someone is waiting with your name, and you can sleep on the way."],
    tips: ["Agree the price before you set off, with tolls and parking included.", "Shuttle buses are cheaper, but you change in Kuta.", "Plan nothing fixed for the first two hours after landing."],
  },
  "ubud-uluwatu/2": {
    about: ["Tegallalang is a district about 10 km north of Ubud, known for rice fields cut in steps down a green valley.", "Most people take a picture from the road. Walk down into the terraces instead, and it becomes a different place."],
    tips: ["Paths can be muddy and narrow, so skip the sandals.", "Carry small notes: farmers ask for a little to cross their land.", "Going on to Kintamani? The terraces are on the way."],
  },
  "ubud-uluwatu/3": {
    about: ["The Campuhan ridge is a paved path of about 2 km along a grassy hilltop on the edge of Ubud, with a valley on each side.", "It starts next to Pura Gunung Lebah, a temple from the 8th century that stands where two rivers meet. It is one of the oldest in Ubud."],
    tips: ["There is almost no shade, so be done before nine.", "Bring water. There is little to buy on the way.", "Cover up if you want to step into the temple."],
  },
  "ubud-uluwatu/4": {
    about: ["Padang Padang is a small beach on Bali’s southern peninsula, set between big rocks. It is also a well-known surf spot, so there is usually someone good to watch.", "Suluban beach, a little further west, is reached through caves in the cliff if you want to see another."],
    tips: ["Check the tide: the sand shrinks when the water is high.", "The sea can be rough. Ask locally before you swim.", "Monkeys live on this coast, so close your bag."],
  },
  "ubud-uluwatu/5": {
    about: ["Everyone flies out of the same airport, and the roads in the south of Bali are often full. From Uluwatu the distance is short, but the time is not.", "Book the car the evening before and leave with time to spare."],
    tips: ["Add an extra hour if you leave in the late afternoon.", "Keep some rupiah for the driver.", "Have your departure papers ready on your phone."],
  },
  "hanoi-hoi-an/1": {
    about: ["The Old Quarter lies around and north of Hoan Kiem Lake. It is also called the 36 streets, because each one used to belong to a single craft or trade.", "Only Hoi An has longer unbroken rows of old houses in Vietnam. The streets are narrow and busy, and best on foot."],
    tips: ["Cross the road slowly and steadily. The scooters go around you.", "Pick a stall that cooks one dish and is full of locals.", "Traffic is closed around the lake at weekends."],
  },
  "hanoi-hoi-an/2": {
    about: ["This is where President Ho Chi Minh rests, in the middle of Ba Dinh Square. He read the Declaration of Independence here on 2 September 1945.", "You walk past in a quiet, slow line. The museum next door, shaped like a white lotus, tells the rest of the story."],
    tips: ["It is open in the mornings only.", "It closes for about two months around the end of the year. Check before you go.", "Cameras and bags are checked in, so carry little. Cover shoulders and knees."],
  },
  "hanoi-hoi-an/3": {
    about: ["Hoi An has no airport of its own. Da Nang is the nearest, with regular flights from Hanoi, and the drive to Hoi An takes about 45 minutes."],
    tips: ["Agree a fixed taxi price: it is often better than the meter on this route.", "Shared shuttle buses cost less.", "A midday flight gets you there before the lanterns are lit."],
  },
  "hanoi-hoi-an/4": {
    about: ["Tra Que is a village of herb and vegetable gardens just outside Hoi An, an easy ride by bicycle.", "You can watch the farmers at work, and several gardens run a short cooking class with what they pick."],
    tips: ["Come early, when it is cool and people are in the fields.", "Book a cooking class the day before.", "Ask your guesthouse for a bicycle: many lend them."],
  },
  "hanoi-hoi-an/5": {
    about: ["My Son is a valley of brick temples built by the Cham kingdom, and a UNESCO World Heritage site.", "Some towers still stand tall, others are half taken back by the trees. The museum near the entrance helps you make sense of it."],
    tips: ["See the museum first: it closes half an hour before the rest.", "Go early or late to miss the tour groups and the heat.", "Bring a hat and water."],
  },
  "hanoi-hoi-an/6": {
    about: ["Da Nang is the airport for all of central Vietnam. The road from Hoi An is easy, usually about 45 minutes to an hour."],
    tips: ["Collect your tailoring the evening before, so there is time to fix it.", "Set the taxi price before you get in.", "Leave three hours before an international flight."],
  },
  "kerala-family/1": {
    about: ["Cochin International Airport is Kerala’s busiest airport, and it runs on solar power. It is at Nedumbassery, about 25 km from the city centre, and Fort Kochi is further still, out by the sea.", "Give the drive the whole early afternoon, and you still reach the water before sunset."],
    tips: ["Agree the fare at the counter, not at the kerb.", "Carry snacks and water for the children.", "Traffic is heavy at the end of the working day."],
  },
  "kerala-family/2": {
    about: ["Fort Kochi takes its name from Fort Manuel, the first European fort on Indian soil, held by the Portuguese.", "The old quarter is small, shady and flat. Walk without a plan between the churches, cafés and warehouses."],
    tips: ["Start before nine, while it is cool.", "Pushchairs manage most streets, but not every pavement.", "Mattancherry, the spice quarter, is right next to it."],
  },
  "kerala-family/3": {
    about: ["Munnar sits at about 1,600 metres in the Western Ghats, surrounded by tea. By road it is around four hours from Kochi, and the last part is steep and full of bends.", "It is one of the prettiest drives of the trip, so stop when the tea fields begin."],
    tips: ["Take motion sickness tablets before the bends, not during.", "Leave after breakfast to arrive in daylight.", "Pack a light jacket: evenings are cooler than on the coast."],
  },
  "kerala-family/4": {
    about: ["Eravikulam, set up in 1978, was Kerala’s first national park. It protects the Nilgiri tahr, a rare mountain goat that often stands quite close to the path.", "Anamudi, the highest peak in South India at 2,695 metres, rises here. Every twelve years the hills turn blue with neelakurinji flowers; the last time was in 2018."],
    tips: ["Be at the counter before 8:30 am, or wait for hours.", "Check dates before you go: the park closes for part of the year.", "Do not feed or touch the goats."],
  },
  "kerala-family/5": {
    about: ["A kettuvallam is Kerala’s traditional houseboat: a wooden hull under a thatched roof. Today’s boats have bedrooms, a kitchen and a bathroom, and some have air conditioning.", "You can take one for twelve hours or for a few days. The crew cooks while the villages, paddy fields and palms drift by."],
    tips: ["Book with an operator, not with someone who stops you on the street.", "In the busy season, book well ahead.", "Ask about life jackets in children’s sizes."],
  },
  "kerala-family/6": {
    about: ["The airport is north of Kochi, so you pass the whole city on the way from Alleppey. The road is good, but it is slow around town."],
    tips: ["Leave right after breakfast on the boat.", "Tell the crew your flight time the evening before.", "Keep a change of clothes in your hand luggage."],
  },
  "krabi-koh-lanta/1": {
    about: ["Ao Nang is Krabi’s main resort town, with a long beach that faces the sunset. Longtail boats come and go from both ends of the sand.", "Walk towards the western end as the light goes. The limestone cliffs turn orange just before the sun drops."],
    tips: ["Do not swim near the creek at the end of the beach. The water there is dirty.", "Buy tomorrow’s boat ticket while you are here.", "Bring mosquito repellent for after dark."],
  },
  "krabi-koh-lanta/2": {
    about: ["Railay is a small peninsula cut off from the road by high limestone cliffs, so every visitor arrives by water. From Ao Nang it is about 10 to 20 minutes in a wooden longtail boat.", "Climbers come from all over the world for the cliffs. You can watch them from the sand."],
    tips: ["Boats leave when they are full, so mornings move faster.", "You board through shallow water: wear shorts and put your phone in a dry bag.", "Ask what time the last shared boat goes back."],
  },
  "krabi-koh-lanta/3": {
    about: ["This is the classic day out from Ao Nang: a boat, four stops for swimming and snorkelling, and lunch on the sand. The islands belong to a marine national park set up in 1983, with coral reefs.", "Speedboats are quicker. Longtail boats are slower, noisier and more fun."],
    tips: ["Ask whether the park fee and lunch are included.", "Do not touch or stand on the coral.", "If the sea is rough, move the trip to another day."],
  },
  "krabi-koh-lanta/4": {
    about: ["Koh Lanta sits between the mainland and the Phi Phi islands. A shared van takes you all the way, and drives onto a car ferry for the crossing. Plan on two and a half to three hours.", "It feels like a different trip once you are there: fewer people, longer beaches."],
    tips: ["Book a day ahead, with pickup at your hotel.", "In high season the ferry queue can be long, so go in the morning.", "Tell the driver which beach you are staying on."],
  },
  "krabi-koh-lanta/5": {
    about: ["The old town was once the island’s port, a safe harbour for Arab and Chinese ships sailing between Phuket, Penang and Singapore.", "Wooden houses still stand on stilts over the water. Thai fishing families, Chinese traders’ descendants and a sea-gypsy community share the street."],
    tips: ["Come in the morning, before the heat.", "A festival fills the street in most years around March.", "Have lunch over the water at the back of a shophouse."],
  },
  "krabi-koh-lanta/6": {
    about: ["The highlight is the Emerald Cave on Ko Mook. You swim 80 metres through the dark in a life jacket, behind a guide, and come out in a lagoon with cliffs all around.", "The other stops are for snorkelling and lunch, so you can skip the swim and still have a good day."],
    tips: ["The cave depends on the tide, so the order of stops may change.", "Do not go if small dark spaces worry you.", "Take a towel and a dry shirt for the ride home."],
  },
  "krabi-koh-lanta/7": {
    about: ["Vans to Krabi airport leave Lanta through the morning, and any travel desk on the island can book one. The van stops for others and waits for the ferry, so it takes longer than the map says."],
    tips: ["Book it the day before, with pickup.", "Allow three to four hours.", "Flying before noon? Spend the last night near the airport."],
  },
  "bangkok-phuket-family/1": {
    about: ["In Thailand, “jay” (เจ) means food without meat or fish. Look for the yellow and red signs on stalls and in food courts.", "On the first night, keep it close to the hotel. A food court is easy with children: they can point at what they want."],
    tips: ["“Vegetarian” can still mean fish sauce. “Jay” does not.", "Say “mai phet” for not spicy.", "Eat early and sleep early: tomorrow starts at the palace."],
  },
  "bangkok-phuket-family/2": {
    about: ["The Grand Palace has been the official residence of the Kings of Siam, and later Thailand, since 1782. The king and his government worked here until 1925.", "Inside the walls is Wat Phra Kaew, the most sacred temple in the country and the home of the Emerald Buddha."],
    tips: ["Covered shoulders and long trousers or skirts, for children too.", "Be there at 8:30 am, before the tour buses and the heat.", "If someone outside says it is closed today, check at the gate."],
  },
  "bangkok-phuket-family/3": {
    about: ["This aquarium lies below the Siam Paragon mall. It covers about 10,000 square metres, with hundreds of kinds of animals and around five million litres of water.", "On a hot afternoon with children, that is exactly where you want to be."],
    tips: ["Book online: the queue at the desk is slow at weekends.", "Bring a light layer, because it is cool inside.", "The mall above has a food floor for after."],
  },
  "bangkok-phuket-family/4": {
    about: ["Phuket’s airport is in the north of the island, and most of the beaches are down the west coast. The drive to Kata takes about an hour.", "With bags and children, a booked car is worth it: someone meets you, and you go straight to the hotel."],
    tips: ["Ask for child seats when you book.", "Send your flight number so the driver knows about delays.", "Travelling light? The Smart Bus runs down the coast."],
  },
  "bangkok-phuket-family/5": {
    about: ["Phuket’s old town grew rich on tin. The money built the Sino-Portuguese houses around Thalang Road, with coloured fronts, tall shutters and shaded walkways.", "Today they hold cafés, small museums and workshops. The streets are short, so little legs can manage."],
    tips: ["Go in the morning, when it is cooler and quieter.", "Look in the side lanes for street art.", "Many places close one day a week, so have a second choice."],
  },
  "bangkok-phuket-family/6": {
    about: ["Phang Nga Bay is a national park of steep limestone islands in calm, green water. One of them, Khao Phing Kan, became James Bond Island after The Man with the Golden Gun.", "The best part is often the canoe ride through sea caves and mangroves, which big boats cannot reach."],
    tips: ["Choose a larger boat with children’s life jackets.", "Ask if canoeing is included.", "It gets busy, so pick a trip that leaves early."],
  },
  "bangkok-phuket-family/7": {
    about: ["Kata is really two beaches side by side. Kata Yai is the big one, and Kata Noi, just south of it, is the small, quiet one.", "There is nothing to see here except sand and sea, which is the point of today."],
    tips: ["A red flag means no swimming, however calm it looks.", "From May to October the currents can be dangerous.", "Bring what you need: there are fewer shops than on Kata Yai."],
  },
  "bangkok-phuket-family/8": {
    about: ["The airport is 32 km north of Phuket Town, and Kata is on the opposite end of the island. The drive takes about an hour on a good day."],
    tips: ["Leave four hours before the flight with children and bags.", "Book the car the evening before.", "Pack swimwear in the suitcase the night before, so it is dry."],
  },
  "chiang-mai-pai/1": {
    about: ["Wat Chedi Luang stands in the middle of the old city. Its huge brick chedi is partly in ruins, with restored sides that show how grand it once was.", "The grounds were once three temples. The city pillar, which is said to protect Chiang Mai, is here too."],
    tips: ["Late afternoon light is best on the brick.", "Cover shoulders and knees.", "It is an easy walk from most of the old city."],
  },
  "chiang-mai-pai/2": {
    about: ["Wat Phra That Doi Suthep sits 1,073 metres up on a mountainside, about 15 km from the city. It is sacred to many Thai people, and on a clear day all of Chiang Mai lies below.", "The last part is a stairway of about 300 steps, or a short ride on the funicular."],
    tips: ["Go early for the view, before the haze builds up.", "Shoulders and knees covered; shoes off inside.", "Shared red trucks go up. Agree the return price first."],
  },
  "chiang-mai-pai/3": {
    about: ["The elephant is Thailand’s national animal. Around 1900 there were an estimated 100,000 in captivity; by 2007 it was only a few thousand.", "A good sanctuary lets you walk near them and watch them eat. It does not offer riding, shows or tricks."],
    tips: ["Read recent reviews before you pay.", "Ask how close visitors get. Less is better for the elephants.", "Wear clothes that can get muddy, and closed shoes."],
  },
  "chiang-mai-pai/4": {
    about: ["Wat Phra Singh is probably the city’s best-known temple. Its large chedi was built in 1345 by King Pha Yu for the ashes of his father.", "Walk to the back for Wihan Lai Kham, a small hall with old Lanna murals and gold patterns on red lacquer."],
    tips: ["Come in late afternoon, then walk straight to the market.", "Cover shoulders and knees.", "Look for the small, carved library on tall stone walls."],
  },
  "chiang-mai-pai/5": {
    about: ["Pai is a small town in the hills of Mae Hong Son province. The minivan from Chiang Mai takes about three hours, and the road bends all the way."],
    tips: ["Book a seat near the front, on a morning van.", "Take a motion sickness tablet before you leave.", "We do not suggest this road on a scooter for beginners."],
  },
  "chiang-mai-pai/6": {
    about: ["Mo Paeng is a set of low falls where the smooth rock works as a natural slide into the pools. It is one of the better places near Pai for a swim.", "On the way you pass a Chinese village, and above it a viewpoint over the valley."],
    tips: ["In the dry season there is less water, but the slide is safer.", "Rocks are slippery: sit down before you slide.", "Bring water shoes and a towel."],
  },
  "chiang-mai-pai/7": {
    about: ["The road back is the same three hours of bends, mostly downhill. Chiang Mai’s airport is close to the city, so once you are down, you are nearly there."],
    tips: ["Take a van that arrives four hours before your flight.", "Ask if it stops at the airport or only at the bus station.", "Use spare time for a last bowl of khao soi."],
  },
  "bangkok-food/1": {
    about: ["Yaowarat Road is the heart of Bangkok’s Chinatown. The Chinese community moved here about 200 years ago to make room for the Grand Palace.", "By day it is a busy shopping street. At sunset the neon comes on and the stalls open, many cooking a single dish that has stayed in the family for three generations."],
    tips: ["Come hungry, and share plates so you can try more.", "Join the longest queue of locals.", "Carry small notes."],
  },
  "bangkok-food/2": {
    about: ["Wat Pho, directly south of the Grand Palace, is known as the Temple of the Reclining Buddha. The giant golden figure fills a whole hall from end to end.", "Walk on through the courtyards afterwards: most visitors leave after the Buddha, and the rest is calm."],
    tips: ["Come at opening time, before the heat and the groups.", "Cover shoulders and knees; shoes off in the hall.", "Tha Tien pier is close, so lunch and the ferry are easy."],
  },
  "bangkok-food/3": {
    about: ["Or Tor Kor opened in 1974 and is run by an organisation for farmers. CNN once named it among the ten best fresh markets in the world.", "It is cleaner and a little dearer than a neighbourhood market, and the fruit is close to perfect. Cooked food is at the back."],
    tips: ["Kamphaeng Phet station on the MRT is right outside.", "Try the fruit you cannot find at home.", "Eat here, then cross the road to the weekend market."],
  },
  "bangkok-food/4": {
    about: ["The Airport Rail Link starts under the Suvarnabhumi terminal and runs above the traffic into the city. At Phaya Thai you can change to the BTS Skytrain."],
    tips: ["It is for Suvarnabhumi only, not Don Mueang.", "Trains are full at rush hour, so leave earlier with big bags.", "It does not run in the middle of the night."],
  },
  "bangkok-ayutthaya/1": {
    about: ["The rail link starts under the terminal at Suvarnabhumi and reaches Phaya Thai in about 26 minutes. From there, the BTS Skytrain takes you further into the city.", "It is the cheapest way in, and traffic cannot touch it."],
    tips: ["Follow the signs down to the lowest floor.", "It runs from about 6 am to midnight.", "Landing at Don Mueang? This train does not go there."],
  },
  "bangkok-ayutthaya/2": {
    about: ["The train is the cheapest and prettiest way to Ayutthaya, and takes 80 minutes to two hours. Trains go through the day on the Northern Line, which first opened in 1896.", "Ordinary trains leave from the old Hua Lamphong station. Most faster ones leave from Krung Thep Aphiwat."],
    tips: ["Check which station your train leaves from.", "The station is across the river from the ruins: take the small ferry.", "Look up the last train back before you set off."],
  },
  "bangkok-ayutthaya/3": {
    about: ["Wat Pho is the Temple of the Reclining Buddha, directly south of the Grand Palace. The golden figure is so long that you see it in pieces, between the pillars.", "At eight in the morning you can have it nearly to yourself."],
    tips: ["Cover shoulders and knees.", "Shoes come off, so wear a pair that is easy to remove.", "The ferry pier at Tha Tien is a short walk away."],
  },
  "bangkok-ayutthaya/4": {
    about: ["Morning traffic in Bangkok is slow, and queues at the airport can be long. Three hours is not too careful.", "Staying near a rail station? The Airport Rail Link takes the traffic out of the plan."],
    tips: ["Check which airport you fly from: the city has two.", "Eat before you leave: airport food costs more.", "Keep some baht for the ride."],
  },
};
