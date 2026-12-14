import type { Trip } from "@/types";
import { tripImages } from "@/config/images";
import { reachManali, standardTrekExclusions } from "./shared";

// Itineraries, inclusions and exclusions come from the Unscaled Himalaya itinerary PDFs.
// TODO: verify with guides: altitudes, best season, fitness and FAQ text (season and access researched online).

export const treks: Trip[] = [
  {
    slug: "chandrakhani-pass-trek",
    name: "Chandrakhani Pass Trek",
    category: "trek",
    featured: true,
    order: 3,
    region: "Kullu Valley",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 3660,
    maxAltitudeFt: 12000,
    difficulty: "Easy",
    pricePerPersonINR: 7200,
    shortDescription: "Pine forest, open meadows and wide views over the Kullu and Parvati valleys.",
    overview: [
      "Chandrakhani Pass sits on a high ridge in the Kullu Valley, with views across the Pir Panjal, the Parvati Range and Deo Tibba. The trail climbs from Rumsu village through pine and oak forest into wide alpine meadows.",
      "Local legend says Jamlu Devta of Malana was carrying a basket of gods over this pass when the wind scattered them across the valley, which is why Kullu is called the Valley of Gods. It is a good first Himalayan trek and a quiet choice away from busier trails.",
    ],
    bestSeason:
      "May to June and September to October. September and early October bring the clearest views. July and August are wet, with slippery trails.",
    fitnessLevel:
      "Suitable for beginners. You should be comfortable walking 5 to 8 hours a day on forest and meadow trails. The pass day is the longest at about 14 km round trip.",
    howToReach: `The trek starts from Rumsu village near Naggar, a 23 km drive from Manali that is included in the package. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Rumsu, trek to Naya Tapru",
        facts: ["Drive 23 km, about 1.5 hrs", "Trek 5 km, 4 to 5 hrs"],
        description:
          "We meet in Manali and drive to Rumsu through the villages of the Kullu Valley. After a packed lunch, the trail climbs gradually through pine and oak forest until it opens onto the mountains. Overnight in tents at Naya Tapru.",
      },
      {
        day: 2,
        title: "Naya Tapru to Chandrakhani Pass and back",
        facts: ["Pass at 3,660 m (12,000 ft)", "Trek 14 km round trip, 7 to 8 hrs"],
        description:
          "The main day. An early start through forest, meadow and open ridge to the pass, with views of the Pir Panjal and Dhauladhar ranges, the Parvati and Malana valleys and Deo Tibba. Time at the top, then back the same way to Naya Tapru.",
      },
      {
        day: 3,
        title: "Naya Tapru to Rumsu, drive to Manali",
        facts: ["Trek 5 km, 3 to 4 hrs", "Drive 23 km, about 1.5 hrs"],
        description:
          "After breakfast we walk down through pine forest and meadows to Rumsu, where the vehicle takes us back to Manali.",
      },
    ],
    inclusions: [
      "Meals from Day 1 lunch to Day 3 breakfast, with vegetarian and egg options.",
      "2 nights in alpine or dome tents on a sharing basis.",
      "All forest permits and entry fees.",
      "Camping equipment: tents, sleeping bags, mattresses, kitchen, dining and toilet tents.",
      "Gaiters and crampons when conditions need them.",
      "Oxygen cylinder and a full first-aid kit.",
      "Transport from Manali to Rumsu and back.",
      "Experienced trek leader, local guides and support staff.",
      "Porters or mules for common camping equipment.",
      "Trek completion certificate from Unscaled Himalaya.",
    ],
    exclusions: [
      "Breakfast on Day 1 and lunch on Day 3.",
      "Backpack offloading (available at extra cost).",
      "Personal porter.",
      "Personal expenses such as snacks, drinks, shopping, phone calls, laundry and tips.",
      "Costs caused by bad weather, roadblocks, natural calamities or medical emergencies.",
    ],
    faqs: [
      {
        q: "Is Chandrakhani Pass good for a first trek?",
        a: "Yes. The altitude is moderate, the trail is well defined and you sleep at the same camp both nights, so you carry less on the pass day.",
      },
      {
        q: "Can I offload my backpack?",
        a: "Yes, a mule or porter can carry your backpack for an extra charge. Ask us when you book so we can arrange it in advance.",
      },
      {
        q: "Will there be snow?",
        a: "In May and early June there are often snow patches near the pass, and we carry gaiters and crampons if needed. By late summer the route is usually clear.",
      },
    ],
    heroImage: tripImages["chandrakhani-pass-trek"].hero,
    galleryImages: tripImages["chandrakhani-pass-trek"].gallery,
  },
  {
    slug: "beas-kund-trek",
    name: "Beas Kund Trek",
    category: "trek",
    featured: true,
    order: 4,
    region: "Solang Valley",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 3690,
    maxAltitudeFt: 12100,
    difficulty: "Easy",
    pricePerPersonINR: 6200,
    shortDescription: "A short walk from Solang Valley to the glacial source of the Beas River.",
    overview: [
      "Beas Kund is the glacial lake at the source of the Beas River, set in a high basin below Hanuman Tibba, Friendship Peak and the Seven Sisters. The trail starts above Solang Valley and follows the river through meadow and moraine.",
      "It is one of the shortest routes to real high-mountain scenery from Manali, and the base camp at Bakarthach is the same one used for the Friendship Peak expedition.",
    ],
    bestSeason:
      "June to October. June has snow near the lake; July and August are green but wetter; September and October are clear and cold.",
    fitnessLevel:
      "Easy to moderate. The lake day is about 12 km over boulders and moraine, 7 to 8 hours in total, so some regular walking or running beforehand helps.",
    howToReach: `The trek starts from Dhundi, 22 km from Manali beyond Solang Valley. Transport from Manali is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Dhundi, trek to Bakarthach",
        facts: ["2,050 m to 3,270 m", "Drive 22 km, 1 to 1.5 hrs", "Trek 4.5 km, 3 to 4 hrs"],
        description:
          "After breakfast we drive to Dhundi and cross the Beas River. The trail passes meadows, shrubs and rocky sections with views of glaciers and snow peaks, reaching Bakarthach by afternoon. Evening tea and an overnight stay at camp.",
      },
      {
        day: 2,
        title: "Bakarthach to Beas Kund and back",
        facts: ["3,270 m to 3,690 m", "Trek about 12 km, 7 to 8 hrs"],
        description:
          "Carrying a packed lunch and rain gear, we cross boulder fields, short steep climbs and moraine into a valley with two waterfalls, then reach Beas Kund below the surrounding peaks. Time at the lake, then back to Bakarthach for dinner.",
      },
      {
        day: 3,
        title: "Bakarthach to Dhundi, drive to Manali",
        facts: ["3,270 m to 2,050 m", "Trek 4.5 km, 3 to 4 hrs", "Drive 22 km"],
        description:
          "We retrace the trail to Dhundi, taking care on the rocky sections, and drive back to Manali through Solang Valley.",
      },
    ],
    inclusions: [
      "All trek permits and entry fees.",
      "Experienced trek leaders and guides.",
      "Camping accommodation with sleeping bags and foam mattresses.",
      "Vegetarian meals during the trek.",
      "Kitchen and dining tents.",
      "First-aid kit and emergency oxygen.",
      "Transport as per the itinerary.",
      "Support staff and porters for common camping equipment.",
    ],
    exclusions: [
      "Hotel stay in Manali.",
      "Personal porter or mule.",
      "Trekking gear rental.",
      "Travel or medical insurance.",
      "Costs caused by weather, roadblocks or other unforeseen situations.",
      "Sightseeing or activities not in the itinerary.",
      "Personal expenses of any kind.",
    ],
    notes: ["Please reach Manali at least a day before the trek starts, in case of travel delays."],
    faqs: [
      {
        q: "How hard is the Beas Kund trek?",
        a: "The first and last days are short. The lake day is long and rocky, but there is no technical section, so fit beginners manage it well.",
      },
      {
        q: "Where do we sleep?",
        a: "Both nights are in tents at Bakarthach, so you walk to the lake with a light day pack.",
      },
      {
        q: "Is Beas Kund the same base camp as Friendship Peak?",
        a: "Yes, Bakarthach is the base for both, which makes this trek a good preview if you are planning Friendship Peak later.",
      },
    ],
    heroImage: tripImages["beas-kund-trek"].hero,
    galleryImages: tripImages["beas-kund-trek"].gallery,
  },
  {
    slug: "rani-sui-lake-trek",
    name: "Rani Sui Lake Trek",
    category: "trek",
    featured: true,
    order: 5,
    region: "Manali",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 3400,
    maxAltitudeFt: 11155,
    difficulty: "Moderate",
    pricePerPersonINR: 7200,
    shortDescription: "Starts on foot from Manali and climbs through forest to a quiet meadow lake.",
    overview: [
      "Rani Sui is a small lake in alpine meadows above Manali, reached on foot straight from town near Hadimba Temple. The trail climbs through pine, cedar and oak forest to the meadows of Lama Dugh.",
      "From the ridges you see Rohtang Pass, Deo Tibba, Indrasan, the Pir Panjal and the Manalsu glacier. It is a short trek with no long drives, good for beginners and anyone with only a few days.",
    ],
    bestSeason: "May to October. Meadows flower in June and July; September and October are the clearest.",
    fitnessLevel:
      "Moderate. The second day is long at 14 to 15 km, so you should be able to walk most of a day with steady climbs.",
    howToReach: `The trek starts on foot from Manali near Hadimba Temple, so no drive is needed. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Lama Dugh",
        facts: ["Trek about 4.5 km, 4 to 5 hrs", "Lunch and dinner"],
        description:
          "We start near Hadimba Temple and climb steadily through dense forest. Views of Rohtang Pass, Deo Tibba, the Pir Panjal and Indrasan open up as we gain height. Overnight in tents at Lama Dugh, a wide meadow known for its wildflowers.",
      },
      {
        day: 2,
        title: "Lama Dugh to Rani Sui Lake and back",
        facts: ["Trek 14 to 15 km", "Breakfast, lunch and dinner"],
        description:
          "An early start for a steady climb through flowering meadows, with views over the Kullu Valley and the Beas River. The lake sits among meadows, snow patches and shepherd camps. Time to rest at the lake, then back to Lama Dugh.",
      },
      {
        day: 3,
        title: "Lama Dugh to Manali",
        facts: ["Trek 4.5 km, 3 to 4 hrs", "Breakfast"],
        description: "We walk back down the same forest trail to Manali.",
      },
    ],
    inclusions: [
      "All trek permits and entry fees.",
      "Experienced trek leaders and guides.",
      "Camping accommodation with sleeping bags and foam mattresses.",
      "Vegetarian meals during the trek.",
      "Kitchen and dining tents.",
      "First-aid kit and emergency oxygen.",
      "Support staff and porters for common camping equipment.",
    ],
    exclusions: [
      "Hotel stay in Manali.",
      "Personal porter or mule.",
      "Trekking gear rental.",
      "Travel or medical insurance.",
      "Costs caused by weather, roadblocks or other unforeseen situations.",
      "Sightseeing or activities not in the itinerary.",
      "Personal expenses of any kind.",
    ],
    faqs: [
      {
        q: "Do we need any transport?",
        a: "No. The trek begins and ends on foot in Manali, so you can walk out of your hotel to the start.",
      },
      {
        q: "Is it suitable for beginners?",
        a: "Yes, if you are reasonably fit. The lake day is long, but the trail is not technical.",
      },
      {
        q: "What is the camp like?",
        a: "Lama Dugh is an open meadow with views of the Manali peaks. We pitch sharing tents with a kitchen and dining tent.",
      },
    ],
    heroImage: tripImages["rani-sui-lake-trek"].hero,
    galleryImages: tripImages["rani-sui-lake-trek"].gallery,
  },
  {
    slug: "bhrigu-lake-trek",
    name: "Bhrigu Lake Trek",
    category: "trek",
    featured: true,
    order: 7,
    region: "Manali",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 4267,
    maxAltitudeFt: 14000,
    difficulty: "Moderate",
    pricePerPersonINR: 7200,
    shortDescription: "Forest, wide alpine meadows and a high lake that changes with the season.",
    overview: [
      "Bhrigu Lake sits at about 4,267 m above Manali, surrounded by the Pir Panjal and Dhauladhar ranges, with views of Friendship Peak, Deo Tibba and Hanuman Tibba. The route climbs from Kulang village through forest into large alpine meadows.",
      "The lake changes through the season: frozen in winter, melting in May with a ring of ice, and surrounded by green meadows and wildflowers by midsummer. It is one of the most popular short treks near Manali.",
    ],
    bestSeason:
      "May to October. May and June have snow and a partly frozen lake; July and August are green; September and October are clear and cold.",
    fitnessLevel:
      "Moderate. The lake day gains about 1,400 m over 10 to 11 km with steep and rocky sections, so build up with regular cardio for a few weeks.",
    howToReach: `We meet at 10 AM at Nehru Park on Mall Road, Manali, and drive 7.5 km to Kulang village. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Kulang, trek to Mori Dugh",
        facts: ["2,050 m to 2,850 m", "Drive 7.5 km, 30 min", "Trek 5 km, 4 to 5 hrs", "Meet 10 AM, Nehru Park"],
        description:
          "The group meets at Nehru Park and drives to Kulang village. The trail climbs steadily through pine, oak and birch forest, crossing small streams, to the meadow camp at Mori Dugh. Lunch at camp and an overnight stay in tents.",
      },
      {
        day: 2,
        title: "Mori Dugh to Bhrigu Lake and back",
        facts: ["2,850 m to 4,267 m", "Trek 10 to 11 km, 7 to 8 hrs"],
        description:
          "After breakfast we climb through steep and rocky sections into wide meadows where horses graze, with the Himalayan peaks all around. Time at the lake to rest and take photos, then back down the same trail to Mori Dugh for dinner.",
      },
      {
        day: 3,
        title: "Mori Dugh to Kulang, drive to Manali",
        facts: ["2,850 m to 2,050 m", "Trek 5 km, 3 to 4 hrs"],
        description:
          "A relaxed breakfast, then down through the forest to Kulang village, where the vehicle takes us back to Manali.",
      },
    ],
    inclusions: [
      "2 nights in alpine or dome tents at Mori Dugh on a sharing basis.",
      "Meals from Day 1 lunch to Day 3 breakfast, with vegetarian and egg options.",
      "Sleeping bags, sleeping mats and camping tents.",
      "Experienced, certified trek leaders trained in mountaineering and wilderness safety.",
      "First-aid kit and emergency oxygen.",
      "Porters or mules for common camping and kitchen equipment.",
      "Safety equipment, including static rescue ropes and seat harnesses.",
      "Insurance cover for Unscaled Himalaya staff.",
      "Transport from Manali to Kulang and back.",
      "Forest entry permits, camping fees and all campsite arrangements.",
    ],
    exclusions: standardTrekExclusions,
    faqs: [
      {
        q: "When is the lake frozen?",
        a: "The lake is usually frozen until May and melts through late May and June. From July it is fully open and surrounded by green meadows.",
      },
      {
        q: "Is Bhrigu Lake hard for beginners?",
        a: "It is a moderate trek. The lake day is steep and long at altitude, so beginners should prepare with a few weeks of regular cardio.",
      },
      {
        q: "Where is the meeting point?",
        a: "Nehru Park on Mall Road, Manali, at 10 AM on Day 1.",
      },
    ],
    heroImage: tripImages["bhrigu-lake-trek"].hero,
    galleryImages: tripImages["bhrigu-lake-trek"].gallery,
  },
  {
    slug: "ghepan-lake-trek",
    name: "Ghepan Lake Trek",
    category: "trek",
    featured: true,
    order: 8,
    region: "Lahaul",
    route: "Manali to Manali",
    durationDays: 4,
    maxAltitudeM: 4140,
    maxAltitudeFt: 13583,
    difficulty: "Moderate",
    pricePerPersonINR: 12000,
    shortDescription: "Across the Atal Tunnel to a turquoise glacial lake in remote Lahaul.",
    overview: [
      "Ghepan Lake is a glacial lake at about 4,140 m in Lahaul, known for its turquoise water and the snow peaks that surround it. The route starts at Sissu, across the Atal Tunnel from Manali, and climbs through valleys, meadows and rocky ground.",
      "Lahaul is drier and far less visited than the Kullu side, so the trail feels remote even though it is only a short drive from Manali.",
    ],
    bestSeason:
      "Late June to September. The trail is usually under snow outside this window; mid-July to mid-September is the most reliable.",
    fitnessLevel:
      "Moderate. Days are 4 to 9 km, but the altitude is high and nights are cold, so good general fitness and some trekking experience help.",
    howToReach: `Day 1 is a hotel day in Manali. On Day 2 we drive 40 km through the Atal Tunnel to Sissu, included in the package. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["Hotel or guest house in Manali", "Dinner"],
        description:
          "Arrive in Manali and report at the meeting point. A team briefing on the trek, safety and an equipment check, then free time to rest, rent gear or explore Manali.",
      },
      {
        day: 2,
        title: "Manali to Sissu via Atal Tunnel, trek to camp",
        facts: ["2,050 m to 3,500 m", "Drive 40 km, 1.5 hrs", "Trek 8 to 9 km, 4 to 5 hrs"],
        description:
          "We drive through the Atal Tunnel to Sissu village. The trail climbs steadily, crossing small streams, to a meadow campsite with wildflowers and mountain views. Overnight in tents.",
      },
      {
        day: 3,
        title: "Camp to Ghepan Lake and back",
        facts: ["3,500 m to 4,140 m", "Trek 4 km, 1.5 to 2 hrs each way"],
        description:
          "A climb with a few steep, rocky sections opens onto alpine meadows and the lake below the surrounding peaks. Time at the lake, then back to camp for dinner.",
      },
      {
        day: 4,
        title: "Camp to Sissu, drive to Manali",
        facts: ["3,500 m to 2,050 m", "Trek 8 km, 4 to 5 hrs"],
        description: "After breakfast we walk down to Sissu, where the vehicle takes us back to Manali.",
      },
    ],
    inclusions: [
      "1 night in a hotel in Manali and 2 nights in alpine or dome tents on a sharing basis.",
      "Meals from Day 1 dinner to Day 4 breakfast, with vegetarian and egg options.",
      "Sleeping bags, sleeping mats and camping tents.",
      "Experienced, certified trek leaders trained in mountaineering and wilderness safety.",
      "First-aid kit and emergency oxygen.",
      "Porters or mules for common camping and kitchen equipment.",
      "Safety equipment, including static rescue ropes and seat harnesses.",
      "Insurance cover for Unscaled Himalaya staff.",
      "Transport from Manali to Sissu and back.",
      "Forest entry permits, camping fees and all campsite arrangements.",
    ],
    exclusions: [
      "Personal trekking gear such as jackets, trekking shoes, trekking pants, backpacks and gloves.",
      "Travel or trekking insurance for participants.",
      "Personal porter or mule for your own luggage.",
      "Costs caused by bad weather, roadblocks, natural calamities or emergencies.",
      "Personal expenses such as snacks, drinks, laundry and shopping.",
      "Anything not listed under inclusions.",
    ],
    faqs: [
      {
        q: "Why does the trek start with a day in Manali?",
        a: "It gives you time to arrive, rest and meet the team for the safety briefing and gear check before we cross into Lahaul.",
      },
      {
        q: "How cold does it get?",
        a: "Days are usually mild, but nights at camp can drop close to freezing even in summer. Bring proper warm layers.",
      },
      {
        q: "Can the trek be done in May?",
        a: "Usually not. The approach stays under heavy snow until late June in most years.",
      },
    ],
    heroImage: tripImages["ghepan-lake-trek"].hero,
    galleryImages: tripImages["ghepan-lake-trek"].gallery,
  },
  {
    slug: "sar-pass-trek",
    name: "Sar Pass Trek",
    category: "trek",
    featured: true,
    order: 9,
    region: "Parvati Valley",
    route: "Kasol to Barshaini",
    durationDays: 5,
    maxAltitudeM: 4200,
    maxAltitudeFt: 13800,
    difficulty: "Moderate",
    pricePerPersonINR: 8200,
    shortDescription: "Five days through Parvati forests and snowfields, with a long slide off the pass.",
    overview: [
      "Sar Pass crosses a high ridge above the Parvati Valley, starting in Kasol and finishing at Barshaini. Over about 42 km the trail moves through rhododendron and pine forest, Grahan village, open meadows and snowfields to the pass at around 4,200 m.",
      "The name comes from the local word for lake, after a small glacial lake on the route. No previous experience is needed, which makes it a popular first multi-day trek for families, school groups and beginners.",
    ],
    bestSeason:
      "Mid-May to June for snow on the pass and the snow slide; September and October for clear, colder conditions with less snow.",
    fitnessLevel:
      "Easy to moderate, but five consecutive days. The pass day is 14 km and 6 to 8 hours, partly on snow, so regular cardio for a month beforehand helps.",
    howToReach:
      "The trek starts at Kasol in the Parvati Valley, about 30 km from Bhuntar and 75 km from Manali. Overnight buses run from Delhi to Bhuntar or Kasol (about 12 to 13 hours), and Bhuntar airport is the nearest airport. It ends at Barshaini, from where you return to Kasol.",
    itinerary: [
      {
        day: 1,
        title: "Kasol to Grahan village",
        facts: ["1,700 m to 2,350 m", "Trek 10 km, 4 to 5 hrs"],
        description:
          "Meet the team at Kasol base camp for an introduction to trekking basics. The trail follows Grahan Nallah through rhododendron forest, easy at first and steeper near the end, to Grahan village. Overnight under the stars.",
      },
      {
        day: 2,
        title: "Grahan to Min Thach",
        facts: ["2,350 m to 3,400 m", "Trek 7 km, 4 to 5 hrs"],
        description:
          "Through dense forest with gradual climbs and a few steep sections to Min Thach, with views of Nagaru and Sar Top. Dinner and overnight at camp.",
      },
      {
        day: 3,
        title: "Min Thach to Nagaru",
        facts: ["3,400 m to 3,800 m", "Trek 8 km, 4 to 6 hrs"],
        description:
          "The trail steepens through forest and then open ground, with valley views as we climb. Overnight at Nagaru, ready for the pass.",
      },
      {
        day: 4,
        title: "Nagaru to Sar Pass to Biskeri Thach",
        facts: ["3,800 m to 4,200 m to 3,350 m", "Trek 14 km, 6 to 8 hrs"],
        description:
          "An early start over snow to the pass, with views of the Tosh Valley. On the far side comes a snow slide of about 1 km, then meadows and streams down to Biskeri Thach.",
      },
      {
        day: 5,
        title: "Biskeri Thach to Barshaini",
        facts: ["3,350 m to 2,400 m", "Trek 10 km, 4 to 5 hrs"],
        description:
          "Down through pine forest and meadows past the villages of Pulga and Tulga, then over the Parvati River to Barshaini, where the trek ends.",
      },
    ],
    inclusions: [
      "Tents on a sharing basis from Day 1 to Day 4, with separate tents for men and women.",
      "Toilet tents at every campsite; bathing facilities at base camp only.",
      "Sleeping bags and sleeping mats.",
      "Vegetarian or Jain meals from Day 1 lunch to Day 5 lunch: breakfast, lunch, snacks and dinner daily.",
      "Professional, certified guides.",
      "Forest permissions and camping charges.",
    ],
    exclusions: [
      "5% GST.",
      "Travel insurance.",
      "Airfare and transport to Kasol or from Barshaini.",
      "Packed lunch box.",
      "Personal porter charges.",
      "Costs from emergencies.",
      "Extra costs from itinerary changes due to landslides, road blocks, bad weather, strikes or other events outside our control.",
      "Personal expenses of any kind.",
    ],
    faqs: [
      {
        q: "Do I need trekking experience for Sar Pass?",
        a: "No. It is suitable for fit beginners, though the five days and the snow on the pass make it more demanding than a weekend trek.",
      },
      {
        q: "What is the snow slide?",
        a: "Just after the pass, there is a long natural snow slope of about 1 km that trekkers slide down on the way to Biskeri. It is guided by our team and depends on snow conditions.",
      },
      {
        q: "Where does the trek start and end?",
        a: "It starts at Kasol and ends at Barshaini in the Parvati Valley, not in Manali.",
      },
    ],
    heroImage: tripImages["sar-pass-trek"].hero,
    galleryImages: tripImages["sar-pass-trek"].gallery,
  },
  {
    slug: "patalsu-peak-trek",
    name: "Patalsu Peak Trek",
    category: "trek",
    featured: true,
    order: 10,
    region: "Solang Valley",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 4264,
    maxAltitudeFt: 13990,
    difficulty: "Challenging",
    pricePerPersonINR: 7200,
    shortDescription: "A short, steep summit above Solang Valley with views of Hanuman and Deo Tibba.",
    overview: [
      "Patalsu Peak rises to about 13,990 ft above Solang Valley, with views of Friendship Peak, Hanuman Tibba, Deo Tibba and the Beas Kund peaks. It is a real summit without the technical demands of an expedition.",
      "We add a camp at Shagadugh to help with acclimatisation and shorten the summit day. It suits fit beginners, photographers, college groups and experienced trekkers looking for a short climb near Manali.",
    ],
    bestSeason:
      "April to June and September to October for the standard climb. December and January offer a colder snow-trek version that is harder near the summit ridge.",
    fitnessLevel:
      "Challenging for a short trek. Summit day is 12 km over 9 to 10 hours on steep, exposed terrain with no water source, so you need strong stamina.",
    howToReach: `The trek starts from Solang Valley, a 14 km drive from Manali that is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Solang Valley, trek to Shagadugh",
        facts: ["8,400 ft to 10,700 ft", "Drive 14 km, 45 min to 1 hr", "Trek 5 km"],
        description:
          "A short day on a well-marked trail from Solang village, with taps and water points along the way. The extra camp at Shagadugh helps acclimatisation and shortens summit day. An easy acclimatisation walk in the evening.",
      },
      {
        day: 2,
        title: "Shagadugh to Patalsu summit and back",
        facts: ["10,700 ft to 13,990 ft", "Trek 12 km, 9 to 10 hrs", "Carry 2 litres of water"],
        description:
          "An early start across level meadows at the foot of the peak, then up steep, exposed ground along a ridge to the summit. Time to take in the Beas Kund peaks before returning to Shagadugh. There is no water on this route.",
      },
      {
        day: 3,
        title: "Shagadugh to Solang, drive to Manali",
        facts: ["10,700 ft to 8,400 ft", "Trek 5 km"],
        description: "We walk back down to Solang village and drive to Manali.",
      },
    ],
    inclusions: [
      "Meals from Day 1 lunch to Day 3 breakfast, with vegetarian and egg options.",
      "2 nights in alpine or dome tents, 3 to a tent.",
      "Permits and entry fees for the trek route.",
      "Common trekking equipment: tents, mattresses, warm sleeping bags, kitchen, dining and toilet tents.",
      "Gaiters and crampons when needed, oxygen cylinders and a first-aid kit.",
      "Transport from Manali to Solang Valley and back.",
      "Experienced mountaineering and trek leader.",
      "Porters or mules for common equipment.",
      "Achievement certificate from Unscaled Himalaya.",
    ],
    exclusions: [
      "Transport between Manali and the nearest airport or railway station.",
      "Breakfast on Day 1 and lunch on Day 3.",
      "Backpack offloading.",
      "Personal porter.",
      "Any insurance.",
      "Personal expenses and anything not listed under inclusions.",
    ],
    notes: [
      "Backpack offloading: ₹1,500 if paid online at least 10 days before the trek, or ₹1,800 if arranged in Manali.",
      "Maximum offloaded backpack weight is 15 kg, with a waterproof cover. Suitcases and other bags are not accepted.",
    ],
    faqs: [
      {
        q: "Is Patalsu suitable for beginners?",
        a: "Fit beginners can do it, but summit day is long and steep with no water, so come prepared with good stamina.",
      },
      {
        q: "Why do we camp at Shagadugh?",
        a: "The extra camp helps your body adjust to altitude and cuts the distance of the summit push.",
      },
      {
        q: "Can I offload my backpack?",
        a: "Yes, for ₹1,500 if paid online 10 days ahead or ₹1,800 in Manali, up to 15 kg.",
      },
    ],
    heroImage: tripImages["patalsu-peak-trek"].hero,
    galleryImages: tripImages["patalsu-peak-trek"].gallery,
  },
  {
    slug: "shrikhand-mahadev-trek",
    name: "Shrikhand Mahadev Trek",
    category: "trek",
    featured: true,
    order: 12,
    region: "Kullu district",
    route: "Fancha to Fancha",
    durationDays: 5,
    maxAltitudeM: 5227,
    maxAltitudeFt: 17149,
    difficulty: "Challenging",
    pricePerPersonINR: 17000,
    shortDescription: "A demanding pilgrimage to a natural rock Shivling at 5,227 m.",
    overview: [
      "Shrikhand Mahadev is a sacred pilgrimage site at 5,227 m in Kullu district, known for its tall natural rock Shivling. Devotees believe Lord Shiva meditated here, and it is one of the most revered pilgrimages in the Himalayas.",
      "The climb covers 32 to 35 km of forest, alpine meadow, rocky ground and snowfield. The yatra usually runs in July, when the route is opened by the district administration and thousands of pilgrims and trekkers make the journey.",
    ],
    bestSeason:
      "July, during the official yatra window set each year by the Kullu administration. The trek runs only when the route is declared open.",
    fitnessLevel:
      "Challenging. Summit day is about 15 km over 10 to 12 hours with steep rock and glacier sections at high altitude. You need strong endurance and previous trekking experience.",
    howToReach:
      "The trek starts from Fancha village. From Shimla, travel about 130 km to Rampur, then continue by road towards Nirmand and the base village. Travel to and from the base village is not included.",
    itinerary: [
      {
        day: 1,
        title: "Reach Fancha village",
        facts: ["About 2,086 m", "Homestay or tents"],
        description:
          "Arrive at Fancha, the starting point. A briefing on the route and acclimatisation, time to explore the village and meet locals, and an overnight stay.",
      },
      {
        day: 2,
        title: "Fancha to Spa Bhavi",
        facts: ["To 3,500 m", "Trek 6 to 7 km, 3 to 4 hrs"],
        description:
          "A gradual climb through oak, deodar and rhododendron forest, crossing small streams and wooden bridges. Look out for the Himalayan monal and medicinal herbs along the trail. Overnight in tents at the meadow camp of Spa Bhavi.",
      },
      {
        day: 3,
        title: "Spa Bhavi to Maujbaun",
        facts: ["To 4,000 m", "Trek 6 to 7 km, 4 to 5 hrs"],
        description:
          "The trail steepens over rocky ground and open ridges, with views of the Kullu and Spiti mountains. We cross moraine and meadows where Brahma Kamal grows, then climb steeply to Maujbaun camp.",
      },
      {
        day: 4,
        title: "Maujbaun to Shrikhand Mahadev and back",
        facts: ["Summit 5,227 m", "Trek about 15 km, 10 to 12 hrs"],
        description:
          "The hardest day: a steep rocky climb over glacier and ridges to the Shivling, where pilgrims offer prayers, with views of Kinner Kailash, the Parvati Valley and the Spiti mountains. A careful descent back to camp.",
      },
      {
        day: 5,
        title: "Descend to Fancha village",
        facts: ["To 2,086 m", "Trek via Spa Bhavi"],
        description:
          "Down through forest and meadows, with a chance to spot the snow partridge and Himalayan griffon. We reach Fancha around midday.",
      },
    ],
    inclusions: [
      "Experienced trek leader and local support team throughout.",
      "Tents and homestays on a sharing basis.",
      "Freshly prepared meals from Day 1 dinner to Day 5 lunch.",
      "Camping equipment: tents, sleeping bags and sleeping mats.",
      "Bonfire.",
      "First-aid kit and emergency oxygen.",
      "All trek permits and local entry permissions.",
    ],
    exclusions: [
      "Personal trekking gear such as a backpack, shoes, poles and clothing.",
      "Travel to Fancha village and back home after the trek.",
      "Personal expenses, including porters, tips, extra snacks and drinks.",
      "Travel or adventure insurance.",
    ],
    notes: [
      "The yatra opens only when the Kullu administration declares the route safe. Dates can change or be cancelled at short notice, and we confirm departures accordingly.",
    ],
    faqs: [
      {
        q: "When can I do the Shrikhand Mahadev trek?",
        a: "Usually in July, during the official yatra window. The administration fixes the dates each year and can suspend the yatra if the route is unsafe.",
      },
      {
        q: "How hard is it?",
        a: "It is one of the toughest pilgrim treks in India, with a 10 to 12 hour summit day above 5,000 m. Previous high-altitude trekking experience is strongly recommended.",
      },
      {
        q: "Is a medical check needed?",
        a: "The administration may require registration and a health check before the yatra. We share the current requirements when you book.",
      },
    ],
    heroImage: tripImages["shrikhand-mahadev-trek"].hero,
    galleryImages: tripImages["shrikhand-mahadev-trek"].gallery,
  },
  {
    slug: "sara-umga-pass-trek",
    name: "Sara Umga Pass Trek",
    category: "trek",
    featured: true,
    order: 13,
    region: "Parvati Valley to Lahaul",
    route: "Tosh to Manali",
    durationDays: 7,
    maxAltitudeM: 5010,
    maxAltitudeFt: 16437,
    difficulty: "Challenging",
    pricePerPersonINR: 52000,
    shortDescription: "A high crossing from the green Parvati Valley to the dry mountains of Lahaul.",
    overview: [
      "Sara Umga Pass links the Parvati Valley in Kullu with Lahaul. The route follows the Tosh Nallah from Tosh village through forest and alpine meadows, then climbs past a chain of high camps with views of the Tichu Glacier and the peaks above the Tosh Valley.",
      "The pass, at about 5,010 m, is crossed over snow, rock and glacial ground before the trail drops into the open, dry mountains of Lahaul. Seven days from green valley to high desert make it a true crossover trek for experienced trekkers.",
    ],
    bestSeason: "July to September.",
    fitnessLevel:
      "Difficult. Most days are 5 to 8 hours over rocky moraine, boulders and snow, and the pass day is about 8 hours up to 5,010 m. You need good endurance and previous high-altitude trekking experience.",
    howToReach:
      "The trek starts at Tosh village at the head of the Parvati Valley, beyond Kasol and Barshaini. The nearest airport is Bhuntar (Kullu). Travel to Tosh is not included. The trek ends at Chota Dhara in Lahaul, and the drive from there to Manali is included.",
    itinerary: [
      {
        day: 1,
        title: "Tosh to Buddhaban",
        facts: ["2,400 m to 3,020 m (9,908 ft)", "Trek 4 to 5 km, 4 to 5 hrs", "Easy to moderate"],
        description:
          "We meet the trek team at Tosh village in the Parvati Valley and set off along the Tosh Nallah. The trail passes green forest and wooden bridges, gaining height steadily to Buddhaban, a quiet campsite among alpine meadows. Overnight in tents.",
      },
      {
        day: 2,
        title: "Buddhaban to Sharam Thach",
        facts: ["3,020 m to 3,505 m (11,499 ft)", "Trek 6 to 8 km, 6 to 7 hrs", "Moderate to difficult"],
        description:
          "After breakfast the trail climbs through open grassland and rocky sections. The tree line falls away and the views open up to the surrounding peaks and the Tichu Glacier. Overnight at Sharam Thach.",
      },
      {
        day: 3,
        title: "Sharam Thach to Shamshi Thach",
        facts: ["3,505 m to 3,850 m (12,631 ft)", "Trek 4 to 6 km, about 5 hrs", "Moderate to difficult"],
        description:
          "A steep climb over rocky, uneven ground along the upper Tosh Valley, crossing small streams and stretches of glacial terrain. The mountain views grow with every hour. A warm dinner and overnight at Shamshi Thach.",
      },
      {
        day: 4,
        title: "Shamshi Thach to Kuta Thach",
        facts: ["3,850 m to 4,100 m (13,451 ft)", "Trek 6 to 9 km, 7 to 8 hrs", "Moderate to difficult"],
        description:
          "The route gets harder, over moraine, loose stones and boulders, with both gradual and steep climbs. Glaciers and high peaks surround the trail to Kuta Thach, the camp below Sara Umga Pass, where we prepare for the crossing.",
      },
      {
        day: 5,
        title: "Kuta Thach over Sara Umga Pass to Putiruni",
        facts: ["Pass at about 5,010 m (16,437 ft)", "Trek 10 to 12 km, about 8 hrs", "Difficult"],
        description:
          "The hardest day. We start early to cross the pass in good weather, climbing at a steady pace over snow, rock and glacial ground. From the top, the Parvati Valley lies on one side and the bare mountains of Lahaul on the other. The descent to Putiruni crosses snow patches and loose stones, so we move carefully. Dinner and rest at camp.",
      },
      {
        day: 6,
        title: "Putiruni to Chota Dhara",
        facts: ["Down to 3,700 m (12,139 ft)", "Trek 5 to 7 km, about 6 hrs", "Easy to moderate"],
        description:
          "An easier day after the pass. The trail descends through rocky ground and open valleys as the landscape turns to the dry slopes of Lahaul. Our last evening in the mountains at Chota Dhara.",
      },
      {
        day: 7,
        title: "Chota Dhara to Manali",
        facts: ["Drive 100 to 120 km, 4 to 5 hrs depending on roads"],
        description:
          "After breakfast we pack up and drive to Manali through the high valleys and rivers of Lahaul, ending the trek in Manali.",
      },
    ],
    inclusions: [
      "Camping accommodation throughout the trek.",
      "Meals from Day 1 packed lunch to the last day's breakfast.",
      "Experienced trek leader and local mountain guides.",
      "Support staff and camping crew.",
      "Sleeping bags and sleeping mattresses.",
      "Kitchen and dining equipment.",
      "First-aid kit and basic medical support.",
      "Trekking and camping equipment needed for the route.",
      "Permits and forest entry fees.",
      "Transport from Chota Dhara to Manali.",
      "Technical safety equipment as the route requires.",
    ],
    exclusions: [
      "Travel to Tosh, and your journey home from Manali.",
      "Personal expenses such as extra snacks and drinks.",
      "Personal trekking clothing, shoes and backpacks.",
      "Personal porter or backpack offloading.",
      "Travel and high-altitude rescue insurance.",
      "Emergency evacuation and helicopter rescue costs.",
      "Extra accommodation or meals caused by unforeseen delays.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "We cross Sara Umga Pass only when weather and snow conditions are safe, so the pass day can shift.",
    ],
    faqs: [
      {
        q: "How hard is the Sara Umga Pass trek?",
        a: "It is graded difficult. Days 4 and 5 cross moraine, boulders and snow, and the pass day is about 8 hours up to roughly 5,010 m. Previous high-altitude trekking experience is strongly recommended.",
      },
      {
        q: "Where does the trek start and end?",
        a: "It starts at Tosh village in the Parvati Valley and finishes at Chota Dhara in Lahaul. The drive from Chota Dhara to Manali is included; getting to Tosh is not.",
      },
      {
        q: "Can I offload my backpack?",
        a: "Yes, a porter can carry your backpack for an extra charge. Tell us when you book so we can arrange it.",
      },
    ],
    heroImage: tripImages["sara-umga-pass-trek"].hero,
    galleryImages: tripImages["sara-umga-pass-trek"].gallery,
  },
  {
    slug: "pin-parvati-pass-trek",
    name: "Pin Parvati Pass Trek",
    category: "trek",
    featured: true,
    order: 14,
    region: "Parvati Valley to Spiti",
    route: "Barsheni to Manali",
    durationDays: 11,
    maxAltitudeM: 5289,
    maxAltitudeFt: 17352,
    difficulty: "Challenging",
    pricePerPersonINR: 52000,
    shortDescription: "A long, remote crossing from the forests of the Parvati Valley to the high desert of Spiti.",
    overview: [
      "Pin Parvati Pass joins the green Parvati Valley in Kullu with the dry Pin Valley in Spiti. From Barsheni the trail climbs past Kheerganga, then follows the Parvati River for days through forest, meadows and boulder fields to Mantalai Lake at its source.",
      "Above Mantalai the route climbs moraine and glacier to the pass at 5,289 m, then drops into the bare, open landscape of the Pin Valley. It is one of the hardest crossings in Himachal, with long days, river crossings and snow, and is meant for experienced high-altitude trekkers.",
    ],
    bestSeason: "Mid-July to mid-September.",
    fitnessLevel:
      "Extremely difficult. Most days are 5 to 7 hours, the pass day is 7 to 8 hours over snow and glacier up to 5,289 m, and the route has river crossings, moraine and loose rock. You need excellent endurance and previous high-altitude trekking experience.",
    howToReach:
      "The trek starts at Barsheni, at the head of the Parvati Valley, about 50 km by road from Bhuntar (Kullu) airport. Travel to Barsheni is not included. The trek ends at Mudh in Spiti, and the drives from Mudh to Kaza and from Kaza to Manali are included.",
    itinerary: [
      {
        day: 1,
        title: "Arrive in Barsheni",
        facts: ["2,080 m (6,824 ft)", "About 50 km by road from Bhuntar"],
        description:
          "Reach Barsheni, the starting point of the trek, check into the hotel and meet the team. We check personal gear, go through the route and the basic safety plan, and settle in for the night. Overnight in a hotel or guesthouse.",
      },
      {
        day: 2,
        title: "Barsheni to Kheerganga",
        facts: ["2,080 m to 2,960 m (9,711 ft)", "Trek about 8 km, 5 to 6 hrs"],
        description:
          "After breakfast we set off from Barsheni. The trail climbs gradually through forest and small clearings with views down the Parvati Valley. We reach Kheerganga, settle into camp and rest. Overnight in tents.",
      },
      {
        day: 3,
        title: "Kheerganga to Tunda Bhuj",
        facts: ["2,960 m to 3,200 m (10,499 ft)", "Trek about 11.5 km, 6 to 7 hrs"],
        description:
          "The trail follows the Parvati River through forest, rocky paths and several small streams. The trees gradually give way to open meadows and mountain slopes before we camp at Tunda Bhuj.",
      },
      {
        day: 4,
        title: "Tunda Bhuj to Thakur Kuan",
        facts: ["3,200 m to 3,620 m (11,877 ft)", "Trek about 5.5 km, 4 to 5 hrs"],
        description:
          "Deeper into the upper Parvati Valley, over rocky sections and river crossings around Pandu Pul, a natural rock bridge. The ground is uneven, so we walk carefully. Camp and rest at Thakur Kuan.",
      },
      {
        day: 5,
        title: "Thakur Kuan to Odi Thach",
        facts: ["3,620 m to 3,815 m (12,516 ft)", "Trek about 9.5 km, 5 to 6 hrs"],
        description:
          "Through open meadows, rocky patches and streams, the valley widens as we leave the lower forests behind. We reach Odi Thach by afternoon and spend the rest of the day resting and preparing for the climb ahead.",
      },
      {
        day: 6,
        title: "Odi Thach to Mantalai Lake",
        facts: ["3,815 m to 4,096 m (13,438 ft)", "Trek about 10.5 km, 6 to 7 hrs"],
        description:
          "Over rocky ground and streams to Mantalai Lake, the source of the Parvati River and a key point on the route. The land turns rugged and alpine as we approach. Camp by the lake and a full rest.",
      },
      {
        day: 7,
        title: "Mantalai Lake to Base Camp I",
        facts: ["4,096 m to 4,800 m (15,748 ft)", "Trek about 4.5 km, 5 to 6 hrs"],
        description:
          "A short but steep climb over loose rock and moraine at high altitude. At Base Camp I we check the weather, prepare gear and go through the plan for the pass crossing. Overnight at a high camp.",
      },
      {
        day: 8,
        title: "Cross Pin Parvati Pass (5,289 m) to Base Camp II",
        facts: ["Pass at 5,289 m (17,352 ft), camp at 4,800 m", "Trek about 6.5 km, 7 to 8 hrs"],
        description:
          "The main day of the trek. We start early and climb steeply over snow and glacier to Pin Parvati Pass at 5,289 m. After a short stop for the views, we descend carefully over snow and uneven ground to Base Camp II on the Spiti side.",
      },
      {
        day: 9,
        title: "Base Camp II to Wichkurung Thach",
        facts: ["4,800 m to 3,500 m (11,483 ft)", "Trek about 11.5 km, 5 to 6 hrs"],
        description:
          "A long descent into a very different world of dry slopes, rocky trails and wide open spaces. We take it steadily with breaks along the way and camp at Wichkurung Thach.",
      },
      {
        day: 10,
        title: "Wichkurung Thach to Mudh, drive to Kaza",
        facts: ["To Mudh 3,970 m, then Kaza 3,800 m (12,467 ft)", "Trek about 15.5 km, 5 to 6 hrs", "Drive about 50 km, 1.5 to 2 hrs"],
        description:
          "The last trekking day crosses the open Pin Valley to Mudh village, with Spiti's dry peaks all around. Our vehicle meets us at Mudh for the drive to Kaza. A hot shower and a comfortable night in a hotel or guesthouse.",
      },
      {
        day: 11,
        title: "Kaza to Manali",
        facts: ["Drive about 200 km, 8 to 10 hrs depending on roads"],
        description:
          "After breakfast we drive from Kaza through Spiti and over Kunzum Pass to Manali, subject to road conditions. We reach Manali by evening, where the trek ends.",
      },
    ],
    inclusions: [
      "1 night in a hotel or guesthouse at Barsheni and 1 night at Kaza, on a sharing basis.",
      "Camping accommodation on trek days, with sleeping tents and mattresses.",
      "Meals from Day 1 dinner to the last day's breakfast: breakfast, packed lunch, evening tea with snacks and dinner on trek days.",
      "Experienced trek leader and local mountain guides.",
      "Cook, support staff and camping crew.",
      "Dining tent, kitchen setup and common camping equipment.",
      "First-aid kit and emergency oxygen.",
      "Permits and permissions for the route.",
      "Luggage support as per the package.",
      "Transport from Mudh to Kaza and from Kaza to Manali.",
      "Route management, camp setup and dismantling.",
    ],
    exclusions: [
      "Travel to Barsheni, whether from your home city or from Manali.",
      "Personal trekking gear such as shoes, backpack, jackets, gloves and trekking poles.",
      "Personal sleeping bag, unless arranged separately.",
      "Personal medicines and medical expenses.",
      "Travel and high-altitude evacuation insurance.",
      "Helicopter rescue and emergency evacuation costs.",
      "Extra hotel nights or meals caused by weather or other delays.",
      "Personal expenses such as snacks, drinks and shopping.",
      "Tips for guides, drivers and support staff.",
      "GST, if applicable.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "Keep one extra day after the trek as a buffer for bad weather or difficult trail conditions. If we finish on time, you can use it for onward travel. Accommodation on the buffer day is not included and should be arranged in advance.",
      "We cross Pin Parvati Pass only when weather and snow conditions are safe, so the pass day can shift.",
    ],
    faqs: [
      {
        q: "How hard is the Pin Parvati Pass trek?",
        a: "It is graded extremely difficult. The route has river crossings, moraine, snow and glacier, and the pass day is 7 to 8 hours up to 5,289 m. Previous high-altitude trekking experience is essential.",
      },
      {
        q: "Where does the trek start and end?",
        a: "It starts at Barsheni in the Parvati Valley and the walking ends at Mudh in Spiti's Pin Valley. The drives from Mudh to Kaza and from Kaza to Manali are included; getting to Barsheni is not.",
      },
      {
        q: "Why should I keep a buffer day?",
        a: "Weather and trail conditions near the pass can force a day's wait. Keeping one spare day before your onward travel means a delay won't make you miss a train or flight.",
      },
    ],
    heroImage: tripImages["pin-parvati-pass-trek"].hero,
    galleryImages: tripImages["pin-parvati-pass-trek"].gallery,
  },
  {
    slug: "kalihani-pass-trek",
    name: "Kalihani Pass Trek",
    category: "trek",
    featured: true,
    order: 15,
    region: "Manali and the Pir Panjal",
    route: "Manali to Manali",
    durationDays: 8,
    maxAltitudeM: 4800,
    maxAltitudeFt: 15748,
    difficulty: "Challenging",
    pricePerPersonINR: 16000,
    shortDescription: "A demanding high crossing above Manali, through forest and meadows to a 4,800 m pass and back via Rani Sui.",
    overview: [
      "Kalihani Pass is a high mountain crossing in the Pir Panjal, on the old route between the Kullu Valley and the remote Bara Bhangal region. From Sangchar village near Manali the trail leaves the villages behind for quiet forest, grazing grounds and open alpine country, camping at Jammu Paani, Pani Dhar and Riyali Thatch.",
      "The climb to the pass at 4,800 m is long and demanding, over rock, loose stones and often snow. Beyond it the route drops to Saghor and loops back through Rani Sui lake and the Lama Dugh meadow to Manali, a complete mountain journey away from the crowded trails.",
    ],
    bestSeason:
      "June to October, depending on snow. June and July have snow near the pass; August and September are green but the lower trail can be wet; October is cold and clear, and fresh snow can close the pass.",
    fitnessLevel:
      "Difficult. You should be comfortable walking 6 to 8 hours on consecutive days with steep climbs and descents on uneven ground, and the pass day is 8 to 10 hours up to 4,800 m. Previous multi-day trekking experience is recommended.",
    howToReach: `The trek starts and ends in Manali, and the drive to Sangchar village, where the walking begins, is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["2,050 m (6,730 ft)", "Hotel stay"],
        description:
          "Arrive in Manali and check into the hotel. Keep the day easy after your journey, perhaps with a walk around Old Manali. In the evening the trek leader briefs you on the route and checks your gear.",
      },
      {
        day: 2,
        title: "Manali to Sangchar, trek to Jammu Paani",
        facts: ["To 3,000 m (9,843 ft)", "Drive about 30 km", "Trek about 3 km, 3 to 4 hrs"],
        description:
          "After breakfast we drive to Sangchar village, where the walking begins. The trail climbs gradually through forested slopes and small clearings, leaving the village behind for quieter mountain country. Overnight in tents at Jammu Paani.",
      },
      {
        day: 3,
        title: "Jammu Paani to Pani Dhar",
        facts: ["Trek about 5 km, 5 to 6 hrs"],
        description:
          "A climbing trail through forest and open clearings, with stretches of uneven path. As the trees thin out, wider views of the surrounding ridges open up. We reach camp at Pani Dhar by afternoon and rest.",
      },
      {
        day: 4,
        title: "Pani Dhar to Riyali Thatch",
        facts: ["To 3,647 m (11,965 ft)", "Trek about 4 km, 3 to 4 hrs"],
        description:
          "A short but steady climb over rocky patches and small streams into wide high-altitude grassland. We camp at Riyali Thatch and rest well so the body can adjust before the pass.",
      },
      {
        day: 5,
        title: "Cross Kalihani Pass (4,800 m) to Saghor",
        facts: ["Pass at 4,800 m (15,748 ft), camp at 4,000 m (13,123 ft)", "Trek about 6 km, 8 to 10 hrs"],
        description:
          "The main day of the trek. We start early and climb over rocky ground, loose stones and, depending on the season, snow to Kalihani Pass, with wide views of the surrounding ranges. After a break at the top we descend carefully to camp at Saghor.",
      },
      {
        day: 6,
        title: "Saghor to Rani Sui",
        facts: ["Trek about 8 km, 7 to 8 hrs"],
        description:
          "Descending and rolling trails take us from rocky slopes back into greener country with streams and open patches. We camp beside Rani Sui, a quiet alpine lake, for a peaceful evening after the crossing.",
      },
      {
        day: 7,
        title: "Rani Sui to Lama Dugh",
        facts: ["To 3,170 m (10,400 ft)", "Trek about 6 km, 6 to 7 hrs"],
        description:
          "A mix of climbs and descents along high slopes with views over the valleys. By afternoon we reach Lama Dugh, a wide meadow looking over the Beas Valley, for the last night in the mountains.",
      },
      {
        day: 8,
        title: "Lama Dugh to Manali",
        facts: ["To 2,050 m (6,730 ft)", "Trek about 7 km, 4 to 5 hrs"],
        description:
          "After breakfast we descend through pine and deodar forest as the Manali valley comes back into view. The trek ends in Manali.",
      },
    ],
    inclusions: [
      "1 night in a hotel or guesthouse in Manali on Day 1, on a sharing basis.",
      "Camping accommodation on trek days, on a twin or triple sharing basis.",
      "Meals from Day 1 dinner to Day 8 breakfast.",
      "Experienced trek leader, local guides and support staff.",
      "Transport from Manali to Sangchar village, where the trek starts.",
      "Tents, sleeping bags, sleeping mats and dining arrangements.",
      "Kitchen and cooking staff.",
      "First-aid kit and basic medical support.",
      "Permits and forest fees, where applicable.",
      "Porter or mule support for common camping equipment.",
    ],
    exclusions: [
      "Travel to Manali from your home city and back.",
      "Meals on the journey to and from Manali.",
      "Personal trekking gear such as shoes, backpack, trekking poles, jackets and a headlamp.",
      "Personal porter or mule for your own luggage.",
      "Extra hotel nights in Manali beyond the itinerary.",
      "Emergency evacuation, helicopter rescue and medical expenses.",
      "Costs caused by bad weather, roadblocks, natural calamities or other unforeseen events.",
      "Personal expenses such as snacks, drinks, laundry and shopping.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "Weather near the pass can change quickly. The trek leader may delay the crossing or turn back if conditions are unsafe.",
    ],
    faqs: [
      {
        q: "How difficult is the Kalihani Pass trek?",
        a: "It is graded difficult because of the altitude, long walking days, steep climbs and rough ground near the pass. Good fitness and previous multi-day trekking experience are recommended.",
      },
      {
        q: "Is it suitable for beginners?",
        a: "It is not a good first Himalayan trek. If you have good endurance and have done multi-day hikes before, you can take it on after proper preparation.",
      },
      {
        q: "Will there be snow?",
        a: "Usually, around the upper sections and the pass, especially early in the season. How much depends on recent weather.",
      },
      {
        q: "Is there mobile network on the trek?",
        a: "Coverage is unreliable once you leave Manali, so expect to be out of contact for most of the trek.",
      },
    ],
    heroImage: tripImages["kalihani-pass-trek"].hero,
    galleryImages: tripImages["kalihani-pass-trek"].gallery,
  },
  {
    slug: "miyar-valley-trek",
    name: "Miyar Valley Trek",
    category: "trek",
    featured: true,
    order: 16,
    region: "Miyar Valley, Lahaul",
    route: "Manali to Manali",
    durationDays: 7,
    maxAltitudeM: 4024,
    maxAltitudeFt: 13202,
    difficulty: "Moderate",
    pricePerPersonINR: 18000,
    shortDescription: "A quiet walk up a remote Lahaul valley of glacial streams, meadows and huge granite walls.",
    overview: [
      "Miyar Valley is a remote corner of Lahaul, far from the busy tourist trails, known for wide open landscapes, glacial streams, traditional villages and massive rock formations. We drive from Manali through the Atal Tunnel to Khanjer, the starting point of the trek.",
      "From Khanjer the trail moves up the valley through Yolling and Zardong to Palpu and the upper reaches around Kesar Yon Choo at about 4,024 m, then follows the valley back down. Over about 60 km you pass village fields, green grazing grounds, rocky corridors and glacial country.",
    ],
    bestSeason:
      "June to September. June has snow patches and cold nights; July and August bring green meadows and wildflowers, with some risk of monsoon disruption; September is clear and cool.",
    fitnessLevel:
      "Moderate. Walking days are 4 to 9 hours, the longest about 17 km, over rocky ground and stream crossings. You should be able to walk most of a day at a steady pace.",
    howToReach: `The trek starts and ends in Manali. The shared drive to Khanjer in the Miyar Valley, about 140 km through the Atal Tunnel and Udaipur, is included both ways. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Khanjer",
        facts: ["3,525 m (11,565 ft)", "Drive about 140 km, 5 to 6 hrs"],
        description:
          "After breakfast we drive through the Atal Tunnel into Lahaul and on via Udaipur up the Miyar Valley. Green slopes give way to the dry, rugged country of Lahaul. At Khanjer we settle in, and in the evening the trek leader goes through the route.",
      },
      {
        day: 2,
        title: "Acclimatisation day at Khanjer",
        facts: ["3,525 m (11,565 ft)", "Rest and an optional short walk"],
        description:
          "A day to get used to the altitude before trekking. Explore the village at an easy pace, with its traditional homes and fields below the mountains. If everyone feels well we take a short acclimatisation walk; the rest of the day is for resting and sorting gear.",
      },
      {
        day: 3,
        title: "Khanjer to Yolling",
        facts: ["3,525 m to 3,763 m (12,346 ft)", "Trek about 9 km, 4 to 5 hrs"],
        description:
          "The trail leaves the village fields for the open valley, over uneven paths and grassland with gentle climbs. The valley widens as we go, with views of the surrounding ridges. Camp at Yolling.",
      },
      {
        day: 4,
        title: "Yolling to Zardong",
        facts: ["3,763 m to 3,861 m (12,667 ft)", "Trek about 12 km, 5 to 7 hrs"],
        description:
          "A longer day through open ground, boulder patches and areas beside the river channels. As we near Zardong, huge rock formations and steep mountain faces close in around the camp.",
      },
      {
        day: 5,
        title: "Zardong to Palpu via Kesar Yon Choo",
        facts: ["Up to 4,024 m (13,202 ft)", "Trek about 12 km, 6 to 8 hrs"],
        description:
          "Into the upper Miyar Valley over rocky ground and glacial channels, with granite walls and snow slopes in view. We spend time around Kesar Yon Choo, the highest point of the trek, before continuing to camp at Palpu.",
      },
      {
        day: 6,
        title: "Palpu to Yolling via Zardong",
        facts: ["Down to 3,763 m (12,346 ft)", "Trek about 17 km, 7 to 9 hrs"],
        description:
          "An early start for the longest day of the trek, retracing the valley past the Gompa area and Zardong to Yolling. Walking the other way shows the valley from a new angle. We take it steadily across rocky sections and streams.",
      },
      {
        day: 7,
        title: "Yolling to Khanjer, drive to Manali",
        facts: ["Trek about 10 km, 4 to 5 hrs", "Drive about 140 km, 5 to 6 hrs"],
        description:
          "The last walk follows the valley back through grassland and stream crossings to Khanjer, where our vehicle meets us for the drive back via Udaipur and the Atal Tunnel. We reach Manali by evening, depending on road and weather conditions.",
      },
    ],
    inclusions: [
      "2 nights at Khanjer in a homestay or camp, as per the package.",
      "Camping at Yolling, Zardong and Palpu.",
      "Meals from Day 1 dinner to Day 7 breakfast, plus a packed lunch for the walk out on Day 7.",
      "Experienced trek leader, local mountain guide and support staff.",
      "Shared transport from Manali to Khanjer and back.",
      "Tents, sleeping bags, sleeping mats and dining arrangements on camping nights.",
      "Kitchen equipment and cooking staff.",
      "Transport of camping gear and common equipment.",
      "Permits and forest fees, where applicable.",
      "Basic first-aid support.",
      "Arrangements for planned river crossings.",
    ],
    exclusions: [
      "Travel to Manali from your home city and back.",
      "Hotel stays in Manali before or after the trek.",
      "Meals on the drive between Manali and Khanjer.",
      "Personal trekking gear such as shoes, backpack, jackets and trekking poles.",
      "Personal porter or mule for your own luggage.",
      "Travel or medical insurance.",
      "Emergency evacuation, helicopter rescue and medical expenses.",
      "Costs caused by road closures, extreme weather or other unforeseen events.",
      "Personal expenses such as snacks, drinks, laundry and shopping.",
      "Anything not listed under inclusions.",
    ],
    faqs: [
      {
        q: "How hard is the Miyar Valley trek?",
        a: "It is graded moderate. The altitude stays between about 3,500 m and 4,000 m, but some days are long, up to 17 km, over rocky ground and stream crossings.",
      },
      {
        q: "Where does the trek start and end?",
        a: "It starts and ends in Manali. The drive to Khanjer in the Miyar Valley, through the Atal Tunnel and Udaipur, takes 5 to 6 hours each way and is included.",
      },
      {
        q: "Why is there a rest day at Khanjer?",
        a: "Khanjer is already at 3,525 m, so a day there lets your body adjust before walking higher up the valley.",
      },
    ],
    heroImage: tripImages["miyar-valley-trek"].hero,
    galleryImages: tripImages["miyar-valley-trek"].gallery,
  },
  {
    slug: "khanpari-tibba-trek",
    name: "Khanpari Tibba Trek",
    category: "trek",
    featured: true,
    order: 6,
    region: "Manali",
    route: "Manali to Manali",
    durationDays: 3,
    maxAltitudeM: 4100,
    maxAltitudeFt: 13450,
    difficulty: "Moderate",
    pricePerPersonINR: 7200,
    shortDescription: "From Manali on foot to a quiet summit with wide views of the Pir Panjal.",
    overview: [
      "Khanpari Tibba is a summit above Manali, reached on foot from town through deodar and pine forest. The trail camps at the Lama Dugh meadow before climbing through meadows and rocky ground to the top.",
      "From the summit at about 4,100 m there are views of snow peaks, glaciers and the valleys around Manali. It sees far fewer trekkers than the better-known routes nearby.",
    ],
    bestSeason:
      "May to June and September to October. Avoid July and August, when heavy rain makes the trail slippery. Nights at camp can be close to freezing.",
    fitnessLevel:
      "Moderate. Summit day is about 9 km over 7 to 8 hours with steep and rocky sections, so build up with a few weeks of regular cardio.",
    howToReach: `The trek starts and ends on foot in Manali near Hadimba Temple, so no drive is needed. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Lama Dugh",
        facts: ["2,050 m to 3,217 m", "Trek about 7 km, 4 to 5 hrs"],
        description:
          "We start near Hadimba Temple and climb through pine, cedar and oak forest. Views of Rohtang Pass, Deo Tibba, the Pir Panjal, Bara Shigri glacier and Indrasan open up as we gain height. Overnight in tents at the Lama Dugh meadow.",
      },
      {
        day: 2,
        title: "Lama Dugh to Khanpari Tibba and back",
        facts: ["Summit about 4,100 m", "Trek about 9 km, 7 to 8 hrs"],
        description:
          "An early start on a trail that steepens through meadows and rocky sections, with views of snow peaks, glaciers and valleys. Time at the summit, then back to Lama Dugh for the night.",
      },
      {
        day: 3,
        title: "Lama Dugh to Manali",
        facts: ["3,215 m to 2,050 m", "Trek 7 km, 3 to 4 hrs"],
        description: "We walk back down the same forest trail to Manali.",
      },
    ],
    inclusions: [
      "All trek permits and entry fees.",
      "Experienced trek leaders and guides.",
      "Camping accommodation with sleeping bags and foam mattresses.",
      "Vegetarian meals during the trek.",
      "Kitchen and dining tents.",
      "First-aid kit and emergency oxygen.",
    ],
    exclusions: [
      "Hotel stay in Manali.",
      "Personal porter or mule.",
      "Trekking gear rental.",
      "Travel or medical insurance.",
      "Costs caused by weather, roadblocks or other unforeseen situations.",
      "Sightseeing or activities not in the itinerary.",
      "Personal expenses of any kind.",
    ],
    faqs: [
      {
        q: "How is this different from the Rani Sui Lake trek?",
        a: "Both camp at Lama Dugh. Rani Sui goes to a meadow lake, while Khanpari Tibba climbs higher to a summit, so the second day is steeper and rockier.",
      },
      {
        q: "Is it suitable for beginners?",
        a: "Fit beginners can do it. The summit day is steep in places, so a few weeks of preparation make it much more enjoyable.",
      },
      {
        q: "Do we need any transport?",
        a: "No. The trek begins and ends on foot in Manali.",
      },
    ],
    heroImage: tripImages["khanpari-tibba-trek"].hero,
    galleryImages: tripImages["khanpari-tibba-trek"].gallery,
  },
  {
    slug: "deo-tibba-base-camp-trek",
    name: "Deo Tibba Base Camp Trek",
    category: "trek",
    featured: true,
    order: 11,
    region: "Pir Panjal, Manali",
    route: "Manali to Manali",
    durationDays: 6,
    maxAltitudeM: 4480,
    maxAltitudeFt: 14700,
    difficulty: "Challenging",
    pricePerPersonINR: 8200,
    shortDescription: "Six days below Deo Tibba to the turquoise glacial lake of Chota Chandratal.",
    overview: [
      "Deo Tibba Base Camp sits below Deo Tibba (5,985 m) in the Pir Panjal near Manali, among glaciers, moraine and high alpine ground. The route climbs from Khanol through forest and the meadows of Seri to the remote camp at Tainta.",
      "The high point is Chota Chandratal, a turquoise glacial lake at about 4,480 m surrounded by rock walls and snowfields. It is a remote, quieter trek for people who already have some trekking experience.",
    ],
    bestSeason:
      "June and September to early October. May and June can bring snowfall at base camp; July and August are wet in the lower valley.",
    fitnessLevel:
      "Challenging. Six days at altitude, with steep moraine sections and a long 12 to 13 km descent day. Previous multi-day trekking and 6 to 8 weeks of cardio and leg training are recommended.",
    howToReach: `Transport from Manali to Khanol (18 km) and back is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Manali to Khanol, trek to Chikka",
        facts: ["To 3,200 m", "Drive 18 km", "Trek 6 km, 2 to 3 hrs"],
        description:
          "A short drive to Khanol, then a gradual climb through oak and deodar forest with wildflowers. After a few steep sections the trail eases into Chikka, a quiet campsite with a small temple, shepherd huts and views of Deo Tibba and Indrasan.",
      },
      {
        day: 2,
        title: "Chikka to Seri",
        facts: ["To about 3,900 m", "Trek 8 to 9 km, 6 to 7 hrs"],
        description:
          "Along the Jagatsukh Nallah through oak and deodar forest that opens into the Seri meadows. There are rocky sections and large boulders, so careful footing matters, especially after rain. Camp near a freshwater spring with views of Norbu Peak, Jagatsukh Peak and Deo Tibba.",
      },
      {
        day: 3,
        title: "Seri to Deo Tibba Base Camp (Tainta)",
        facts: ["Trek 4 km, 2 to 3 hrs"],
        description:
          "A harder day following the Jagatsukh Nallah over rocky ground, steep sections and moraine, past a waterfall, to the high camp at Tainta. Time to explore around camp.",
      },
      {
        day: 4,
        title: "Tainta to Chota Chandratal and back",
        facts: ["Lake at about 4,480 m", "Trek 2 to 3 km, about 1 hr each way"],
        description:
          "Across glacial moraine and rocky slopes, with views of the Deo Tibba massif, to Chota Chandratal and its turquoise water below rock walls and snowfields. Time at the lake, then back to Tainta for dinner.",
      },
      {
        day: 5,
        title: "Tainta to Chikka",
        facts: ["Trek 12 to 13 km, 7 to 8 hrs"],
        description:
          "A long descent through rugged ground into the Seri meadow, past streams and waterfalls, then through forest beside the stream down to Chikka for the night.",
      },
      {
        day: 6,
        title: "Chikka to Khanol, drive to Manali",
        facts: ["Trek 6 km, 2 to 3 hrs", "Drive 18 km"],
        description:
          "After breakfast we walk down the forest trail to Khanol, where the vehicle takes us back to Manali through the Kullu Valley.",
      },
    ],
    inclusions: [
      "Permissions from local authorities and entry fees, including IMF (Indian Mountaineering Foundation) permission.",
      "Meals from Day 1 lunch to the last day's breakfast, with vegetarian and egg options.",
      "Well-trained, certified instructors.",
      "Transport between Manali and Khanol.",
      "Dome or alpine tents on a sharing basis; twin-sharing available at extra cost.",
      "Oxygen cylinders and a fully equipped first-aid kit.",
      "Sleeping bags, mattresses, tents, dining and kitchen tents and utensils.",
      "Insurance cover for Unscaled Himalaya staff.",
      "Trek completion certificate from Unscaled Himalaya.",
    ],
    exclusions: [
      "Hotel stay in Manali on the last day.",
      "Porter for personal belongings.",
      "Personal trekking equipment such as poles, shoes, jackets, trek pants and backpacks.",
      "Sightseeing.",
      "Costs from natural calamities or other events outside our control.",
      "Personal expenses and anything not listed under inclusions.",
    ],
    notes: [
      "The itinerary may change with sudden weather or other conditions in the mountains.",
      "We expect you to carry your own backpack. A porter for your backpack costs ₹6,600 if paid online at least 10 days ahead, or ₹8,600 if arranged in Manali.",
      "Maximum backpack weight for a porter is 15 kg, with a waterproof cover. Suitcases, strollers and other bags are not accepted.",
    ],
    faqs: [
      {
        q: "Do we climb Deo Tibba?",
        a: "No. This trek goes to the base camp at Tainta and the glacial lake of Chota Chandratal below the peak. Climbing Deo Tibba itself is a separate technical expedition.",
      },
      {
        q: "How hard is the Deo Tibba Base Camp trek?",
        a: "It is challenging: six days, with moraine and boulder sections above 4,000 m. It suits trekkers who have done at least one multi-day trek before.",
      },
      {
        q: "Will there be snow?",
        a: "In May and June there can be snow and fresh snowfall at base camp. Later in the season the route is mostly clear, though nights are cold.",
      },
    ],
    heroImage: tripImages["deo-tibba-base-camp-trek"].hero,
    galleryImages: tripImages["deo-tibba-base-camp-trek"].gallery,
  },
];
