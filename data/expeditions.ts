import type { Trip } from "@/types";
import { tripImages } from "@/config/images";
import { reachManali } from "./shared";

// Itineraries, inclusions and exclusions come from the Unscaled Himalaya itinerary PDFs.
// TODO: verify with guides: load-ferry altitude, reserve day and FAQ text.

const expeditionPorterNotes = [
  "We expect you to carry your own backpack. A porter for your backpack costs ₹7,600 if paid online at least 10 days ahead, or ₹8,600 if arranged in Manali.",
  "Maximum backpack weight for a porter is 15 kg, with a waterproof cover. Suitcases, strollers and other bags are not accepted.",
];

export const expeditions: Trip[] = [
  {
    slug: "friendship-peak-expedition",
    name: "Friendship Peak Expedition",
    category: "expedition",
    featured: true,
    order: 1,
    region: "Pir Panjal, Manali",
    route: "Manali to Manali",
    durationDays: 6,
    maxAltitudeM: 5289,
    maxAltitudeFt: 17352,
    difficulty: "Challenging",
    pricePerPersonINR: 32000,
    shortDescription: "A first 5,000 m summit with glacier travel and snow climbing, close to Manali.",
    overview: [
      "Friendship Peak (5,289 m) in the Pir Panjal Range is one of the most popular first mountaineering summits in the Indian Himalayas. It is close to Manali and introduces glacier travel, snow climbing and roped movement without highly technical ground.",
      "The plan follows the climb-high, sleep-low principle, with a hotel night and briefing in Manali, a load-ferry day for acclimatisation and a reserve day for weather. All technical climbing gear is included.",
      "Our co-founder Om Prakash summited Friendship Peak during his Advanced Mountaineering Course at ABVIMAS Manali. He plans this climb with the certified guides who lead it on the mountain.",
    ],
    bestSeason:
      "May to June and September to October. Early season has more snow on the route; autumn is colder with firmer, icier ground.",
    fitnessLevel:
      "Challenging. Summit day is about 12 km over 10 to 12 hours on steep, loose ridges in thin air. Prepare with 2 to 3 months of cardio and leg strength training; previous high-altitude trekking is strongly recommended.",
    howToReach: `Day 1 starts at 10 AM on Manali Mall Road, with a hotel night in Manali. Transport to Dhundi and back is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["Meet 10 AM, Manali Mall Road", "Hotel in Manali"],
        description:
          "The group meets on Mall Road and checks into the hotel. An instructor briefs the team, answers questions and checks the mandatory equipment. In the afternoon, a one-hour acclimatisation walk to Hadimba Devi temple, then dinner and an overnight stay.",
      },
      {
        day: 2,
        title: "Manali to Dhundi, trek to Lady Leg base camp",
        facts: ["To 3,840 m", "Drive 21 km, 1 to 1.5 hrs", "Trek 7.5 km, 4 to 5 hrs", "Carry 2 litres of water"],
        description:
          "After breakfast we drive to Dhundi and trek to Lady Leg. The trail starts moderate and is mostly steep up to base camp, with limited water on the way. Overnight in tents at Lady Leg.",
      },
      {
        day: 3,
        title: "Acclimatisation hike and load ferry",
        facts: ["Climb high, sleep low", "Return to Lady Leg"],
        description:
          "An important acclimatisation day. We climb steep moraine and rocky trail towards the higher camp carrying some personal and team gear, spend about an hour at altitude, then return to Lady Leg for the night.",
      },
      {
        day: 4,
        title: "Lady Leg to summit camp",
        facts: ["3,840 m to about 4,300 m", "Trek 4.5 km, 3 to 4 hrs"],
        description:
          "A steep climb along a rugged, rocky ridge, with two or three streams early in the day. Summit camp is barren and cold. Early dinner and rest before the summit push.",
      },
      {
        day: 5,
        title: "Summit push to Friendship Peak (5,289 m)",
        facts: ["About 12 km, 10 to 12 hrs", "Start around 1 AM"],
        description:
          "We leave around 1 AM by headlamp to cross snow and frozen scree while it is firm. The ascent is physically demanding on steep, loose ridges, but not technical. From the top: Hanuman Tibba and the Pir Panjal and Dhauladhar ranges. A careful descent to Lady Leg.",
      },
      {
        day: 6,
        title: "Lady Leg to Dhundi, drive to Manali",
        facts: ["3,840 m to 2,050 m", "Trek 7.5 km, 3 to 4 hrs", "Breakfast only"],
        description:
          "A steep descent to Dhundi, arriving around 1 to 2 PM, where vehicles take us back to Manali. The expedition ends around 2 to 3 PM.",
      },
    ],
    inclusions: [
      "Permissions from local authorities, entry fees and IMF (Indian Mountaineering Foundation) permission.",
      "Trekking insurance for all participants.",
      "Meals from Day 1 dinner to the last day's breakfast, with vegetarian and egg options.",
      "Well-trained, certified climbing instructors.",
      "Transport between Manali and Dhundi.",
      "Dome or alpine tents on a sharing basis; twin-sharing available at extra cost.",
      "Oxygen cylinders and a fully equipped first-aid kit.",
      "Sleeping bags, mattresses, tents, dining and kitchen tents and utensils.",
      "Technical gear: static and dynamic ropes, helmet, ice axe, harness, carabiners, mountaineering boots and crampons, plus descender, jumar, pitons and slings when needed.",
      "Insurance cover for Unscaled Himalaya staff.",
      "Summit certificate from Unscaled Himalaya.",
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
      "The itinerary may change with sudden weather. If weather stops the summit attempt, we use a reserve day for a second attempt.",
      ...expeditionPorterNotes,
    ],
    faqs: [
      {
        q: "Do I need mountaineering experience?",
        a: "No formal course is needed, but previous high-altitude trekking is strongly recommended. Our instructors teach the basics of using crampons, ice axe and ropes on the route.",
      },
      {
        q: "Is the climb technical?",
        a: "It is not highly technical, but it involves snow, scree and steep ridges at over 5,000 m, so ropes and crampons are used where conditions need them.",
      },
      {
        q: "What if the weather is bad on summit day?",
        a: "We keep a reserve day so the team can make a second attempt if weather stops the first.",
      },
    ],
    heroImage: tripImages["friendship-peak-expedition"].hero,
    galleryImages: tripImages["friendship-peak-expedition"].gallery,
  },
  {
    slug: "yunam-peak-expedition",
    name: "Yunam Peak Expedition",
    category: "expedition",
    featured: true,
    order: 2,
    region: "Lahaul, near Baralacha La",
    route: "Manali to Manali",
    durationDays: 7,
    maxAltitudeM: 6111,
    maxAltitudeFt: 20049,
    difficulty: "Challenging",
    pricePerPersonINR: 34000,
    shortDescription: "A non-technical 6,000 m summit near Baralacha La that rewards careful acclimatisation.",
    overview: [
      "Mount Yunam (6,111 m) near Baralacha La in Lahaul is one of the most accessible 6,000 m summits in India. It does not need complex ropework or ice climbing, but the extreme altitude demands strong stamina and strict acclimatisation.",
      "The route drives from Manali through the Atal Tunnel and over Baralacha La, past Deepak Tal and Suraj Tal, to base camp at Bharatpur. We follow a climb-high, sleep-low plan with a load-ferry day before the summit.",
      "The expedition is planned by our co-founder Om Prakash, a qualified mountaineering instructor trained at ABVIMAS Manali and the Nehru Institute of Mountaineering, and led on the mountain by our certified guides.",
    ],
    bestSeason: "Late June to mid-September, when the Manali to Leh highway is open and the route is mostly free of deep snow.",
    fitnessLevel:
      "Very high. You need an excellent aerobic base: aim to run 8 km in 60 to 70 minutes, with squats and lunges, for 2 to 3 months before the climb. Previous high-altitude experience is strongly recommended.",
    howToReach: `The expedition starts and ends in Manali; all transport from Manali to Bharatpur and back is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["2,050 m (6,726 ft)", "Hotel or guest house"],
        description:
          "Arrive in Manali and rest after the journey. Last-minute gear rental or shopping, and a mandatory team briefing with the expedition leader.",
      },
      {
        day: 2,
        title: "Manali to Jispa or Patsau via Atal Tunnel",
        facts: ["To 3,200 m (10,500 ft)", "Drive 85 to 100 km, 3 to 4 hrs"],
        description:
          "Along the Leh-Manali Highway through the Atal Tunnel, from the green Kullu valley into rugged Lahaul. A short, light walk along the Bhaga River to help acclimatise. Overnight at camp.",
      },
      {
        day: 3,
        title: "Jispa to Bharatpur base camp via Baralacha La",
        facts: ["4,500 m to 4,700 m", "Drive 55 to 90 km, 3 to 4 hrs"],
        description:
          "Past the high lakes of Deepak Tal and Suraj Tal, over Baralacha La at 4,850 m, then down slightly to Bharatpur. An afternoon of rest, water and practising movement on loose rock and scree. Overnight in mountaineering tents.",
      },
      {
        day: 4,
        title: "Acclimatisation hike and load ferry",
        facts: ["To about 5,200 m (17,000 ft)", "Return to Bharatpur"],
        description:
          "Climb high, sleep low: we carry some personal and team gear up steep moraine towards the higher camp, spend about an hour at altitude, then return to Bharatpur for the night.",
      },
      {
        day: 5,
        title: "Bharatpur to summit camp",
        facts: ["5,250 m to 5,300 m (about 17,400 ft)", "Trek 4 to 5 km, about 4 hrs"],
        description:
          "A steady, steep climb over loose scree and boulders, with possible glacial stream crossings, at a slow pace to manage heart rate. Summit camp is barren and cold. Early dinner and rest.",
      },
      {
        day: 6,
        title: "Summit push to Yunam Peak (6,111 m), return to Bharatpur",
        facts: ["About 6 km round trip to the summit, then 5 km to Bharatpur", "9 to 11 hrs"],
        description:
          "We start around 1 AM by headlamp to cross snow and frozen scree while it is firm. The climb is physically demanding on thin air and loose ridges but not technical. From the top: the Chandra-Bhaga and Mulkila ranges and the Zanskar peaks. A careful descent to Bharatpur.",
      },
      {
        day: 7,
        title: "Bharatpur to Manali",
        facts: ["Drive 7 to 8 hrs"],
        description:
          "We load the vehicles and drive back through Lahaul, Tandi bridge, Sissu and the Atal Tunnel to Manali, where the expedition ends.",
      },
    ],
    inclusions: [
      "Day 1 hotel in Manali; camps from Day 2 to Day 6.",
      "Dinner on Day 1 and breakfast on Day 2 at the hotel; vegetarian and egg meals from Day 2 lunch to Day 7 breakfast.",
      "Sleeping bag, mattress, tents, kitchen, dining and toilet tents and utensils.",
      "Permits and entry fees.",
      "First-aid kit and emergency oxygen.",
      "Mountaineering-qualified trek leaders, guides and support staff.",
      "Transport from Manali to Bharatpur and back.",
      "Technical gear: climbing ropes, ice axe, harness, carabiners, mountaineering boots, crampons and gaiters.",
      "Insurance cover for Unscaled Himalaya staff.",
    ],
    exclusions: [
      "Hotel stay and meals in Manali on the last day.",
      "Personal equipment such as trek pants, jackets, rucksacks and trekking shoes.",
      "Food during transit.",
      "Insurance.",
      "Porter for personal luggage.",
      "Personal expenses and anything not listed in the itinerary and inclusions.",
    ],
    notes: [
      "The itinerary may change with sudden weather. If weather stops the summit attempt, we use a reserve day for a second attempt.",
      "Terrain is gravel, loose scree and snow patches. Stiff alpine boots (category C/D) and poles with snow baskets are essential.",
      ...expeditionPorterNotes,
    ],
    faqs: [
      {
        q: "Is Yunam a technical climb?",
        a: "No. It needs no complex ropework or ice climbing, but at over 6,000 m the altitude itself is the main challenge.",
      },
      {
        q: "How should I train?",
        a: "Two to three months of high-intensity cardio, running 8 km in about an hour, and leg strength work such as squats and lunges.",
      },
      {
        q: "Why do we drive so high on Day 3?",
        a: "Bharatpur is reached by road over Baralacha La, so the first nights are already high. That is why the plan includes a rest afternoon and a load-ferry day before the summit.",
      },
    ],
    heroImage: tripImages["yunam-peak-expedition"].hero,
    galleryImages: tripImages["yunam-peak-expedition"].gallery,
  },
  {
    slug: "deo-tibba-peak-expedition",
    name: "Deo Tibba Peak Expedition",
    category: "expedition",
    featured: true,
    order: 3,
    region: "Pir Panjal, Manali",
    route: "Manali to Manali",
    durationDays: 12,
    maxAltitudeM: 5985,
    maxAltitudeFt: 19636,
    difficulty: "Challenging",
    pricePerPersonINR: 85000,
    shortDescription: "A 5,985 m dome above Jagatsukh, climbed over glacier and snow from the meadows of Seri.",
    overview: [
      "Deo Tibba (5,985 m) is one of the best-known peaks of the Pir Panjal, rising above the village of Jagatsukh near Manali. Its name means hill of the gods: local legend says the Devtas of the valley gathered on its dome-shaped summit.",
      "The route climbs from Khanol through forest and the meadows of Seri to base camp at Tainta, then over glacier and snow to Camp 1 and the summit camp. Expect moraine, crevassed snow slopes and a steep final section to the top.",
      "The plan starts with a hotel night and briefing in Manali, then builds in a training day at base camp and a load ferry to Camp 1 before the summit push. All technical climbing gear is included.",
    ],
    bestSeason:
      "June and September to early October. Early summer has more snow on the upper mountain; July and August are wet in the lower valley.",
    fitnessLevel:
      "Challenging. Twelve days with long glacier and snow days above 4,200 m and a steep summit slope. Previous high-altitude trekking and 2 to 3 months of cardio and leg strength training are strongly recommended.",
    howToReach: `Day 1 starts at 10 AM on Manali Mall Road, with a hotel night in Manali. Transport from Manali to Khanol and back is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["Meet 10 AM, Manali Mall Road", "Hotel in Manali"],
        description:
          "The group meets on Mall Road and checks into the hotel. An instructor briefs the team, answers questions and checks the mandatory equipment. In the afternoon, a short acclimatisation walk, then dinner and an overnight stay.",
      },
      {
        day: 2,
        title: "Manali to Khanol, trek to Chikka",
        facts: ["Drive 15 km", "Trek 8 km, 2 to 3 hrs", "Ample water on the trail"],
        description:
          "A scenic drive through Sethan to Khanol, then a gradual climb through oak and deodar forest with wildflowers. After a few steep sections the trail eases into Chikka, a quiet campsite with a small temple, shepherd huts and views of Deo Tibba and Indrasan.",
      },
      {
        day: 3,
        title: "Chikka to Seri",
        facts: ["Gain about 750 m", "Trek 7 to 8 km, 5.5 to 6 hrs"],
        description:
          "Along the Jagatsukh Nallah through oak and deodar forest that opens into the Seri meadows. There are rocky sections and large boulders, so careful footing matters, especially after rain. Camp near a freshwater spring with views of Norbu Peak, Malana Pass, Jagatsukh Peak and Deo Tibba.",
      },
      {
        day: 4,
        title: "Seri to Deo Tibba Base Camp (Tainta)",
        facts: ["Gain about 650 m", "Trek 8 km, 5 to 7 hrs"],
        description:
          "A harder day following the Jagatsukh Nallah over rocky ground, steep sections and moraine, past a waterfall, to base camp at Tainta. After setting up camp, an acclimatisation walk to Chota Chandratal, a small lake with views of Deo Tibba.",
      },
      {
        day: 5,
        title: "Acclimatisation and training day",
        facts: ["Rest at Tainta, 4,200 m"],
        description:
          "A day for the body to adjust to the thinner air. There is time for a short walk or rest at camp, and in the evening the expedition leader runs a training and briefing session on climbing technique, safety and the plan for the summit days.",
      },
      {
        day: 6,
        title: "Load ferry to Camp 1 and back",
        facts: ["Gain about 600 m", "Trek 6 km, 4 to 5 hrs", "Carry enough water"],
        description:
          "Climb high, sleep low. We carry climbing gear from Tainta to Camp 1 near Dhanuan Pass over snow slopes with a few steep sections, using proper technique and watching for hidden crevasses. Packed lunch at Camp 1, then back to Tainta for the night.",
      },
      {
        day: 7,
        title: "Tainta to Camp 1",
        facts: ["Gain about 600 m", "Trek 6 km, 4 to 5 hrs"],
        description:
          "The same route as the load ferry, over rocky ground, snowfields and glaciated sections. A steady pace, regular breaks and plenty of water. The team stays together on snow and glacier ground. Rest at Camp 1 before the move to summit camp.",
      },
      {
        day: 8,
        title: "Camp 1 to summit camp",
        facts: ["Gain about 500 m", "Trek 4 km, 4 to 5 hrs", "Carry hot water"],
        description:
          "A climb over snow-covered slopes and steeper sections, carrying only essential gear while the rest stays at Camp 1. Waterproof clothing and gloves are essential. At summit camp we settle into tents, go over the summit plan and rest early.",
      },
      {
        day: 9,
        title: "Summit Deo Tibba (5,985 m), return to Camp 1",
        facts: ["Gain about 400 m", "Trek 6 km, 4 to 6 hrs", "Start before sunrise"],
        description:
          "An early start after a light breakfast, over snow slopes and glaciated ground. The summit dome is wide but steepens near the top. From the summit: Indrasan and the surrounding Himalayan ranges. We descend to Camp 1 the same day, since lower altitude helps recovery.",
      },
      {
        day: 10,
        title: "Camp 1 to Tainta",
        facts: ["Lose about 600 m", "Trek 3 km, 3 to 4 hrs"],
        description:
          "Down the ascent route through rocky and snowy sections, where careful footing still matters. We reach Tainta by afternoon to rest and recover.",
      },
      {
        day: 11,
        title: "Tainta to Chikka",
        facts: ["Lose about 1,400 m", "Trek 16 km, 6 to 8 hrs", "Packed lunch"],
        description:
          "The last camping day: a long, mostly downhill walk back through alpine meadows, forest and rocky sections, with a few steep stretches. Last night under the stars at Chikka.",
      },
      {
        day: 12,
        title: "Chikka to Khanol, drive to Manali",
        facts: ["Trek 8 km, 2.5 to 3 hrs", "Drive 15 km, about 1 hr"],
        description:
          "A final walk down through forest and meadow to Khanol, where the vehicle takes us back to Manali and the expedition ends.",
      },
    ],
    inclusions: [
      "Permissions from local authorities, entry fees and IMF (Indian Mountaineering Foundation) permission.",
      "Meals from Day 1 dinner to the last day's breakfast, with vegetarian and egg options.",
      "Well-trained, certified climbing instructors.",
      "Transport between Manali and Khanol.",
      "Dome or alpine tents on a sharing basis; twin-sharing available at extra cost.",
      "Oxygen cylinders and a fully equipped first-aid kit.",
      "Sleeping bags, mattresses, tents, dining and kitchen tents and utensils.",
      "Technical gear: static and dynamic ropes, helmet, ice axe, harness, carabiners, mountaineering boots and crampons, plus descender, jumar, pitons and slings when needed.",
      "Insurance cover for Unscaled Himalaya staff.",
      "Summit certificate from Unscaled Himalaya.",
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
      "The itinerary may change with sudden weather. If severe weather stops the summit attempt, we use a reserve day for a second attempt.",
      "We expect you to carry your own backpack. A porter for your backpack costs ₹12,600 if paid online at least 10 days ahead, or ₹14,600 if arranged in Manali.",
      "Maximum backpack weight for a porter is 15 kg, with a waterproof cover. Suitcases, strollers and other bags are not accepted.",
    ],
    faqs: [
      {
        q: "How is this different from the Deo Tibba Base Camp trek?",
        a: "The trek stops at Tainta and Chota Chandratal. The expedition goes on over glacier and snow to Camp 1, summit camp and the 5,985 m summit, with technical gear and a training day.",
      },
      {
        q: "Do I need mountaineering experience?",
        a: "No formal course is needed, but previous high-altitude trekking is strongly recommended. The training day at base camp covers crampons, ice axe and rope work before the climb.",
      },
      {
        q: "Why is there a load ferry before the summit?",
        a: "Carrying gear to Camp 1 and sleeping back at Tainta helps the body adjust to altitude, which makes the summit push safer and more likely to succeed.",
      },
    ],
    heroImage: tripImages["deo-tibba-peak-expedition"].hero,
    galleryImages: tripImages["deo-tibba-peak-expedition"].gallery,
  },
  {
    slug: "kanamo-peak-expedition",
    name: "Kanamo Peak Expedition",
    category: "expedition",
    featured: true,
    order: 4,
    region: "Spiti Valley",
    route: "Manali to Manali",
    durationDays: 9,
    maxAltitudeM: 5964,
    maxAltitudeFt: 19567,
    difficulty: "Challenging",
    pricePerPersonINR: 42000,
    shortDescription: "A 5,964 m summit above Kibber village, in the high cold desert of Spiti.",
    overview: [
      "Kanamo Peak (5,964 m) rises above the traditional village of Kibber in the heart of Spiti Valley. It sits in the Trans-Himalaya, a land of barren slopes, wide open valleys and dramatic rock.",
      "The journey crosses the Atal Tunnel and Kunzum Pass into Spiti, with a night in Kaza and two nights in Kibber to acclimatise before the trek to base camp and summit camp. Summit day crosses rocky slopes, loose scree and possible snow.",
      "More than a climb, Kanamo is a chance to experience the raw beauty, isolation and wilderness of the Spiti Himalaya.",
    ],
    bestSeason:
      "June to September. Spiti lies in the rain shadow of the Himalayas, so summers are fairly dry, but snow, strong winds and sudden weather changes can still affect summit day.",
    fitnessLevel:
      "Challenging. You sleep above 4,200 m from Day 3, and summit day is 8 to 12 hours over scree, rock and possible snow up to 5,964 m. Previous high-altitude trekking and 2 to 3 months of cardio and leg strength training are strongly recommended.",
    howToReach: `The expedition starts and ends in Manali, with a hotel night on Day 1. Transport from Manali to Kaza and Kibber and back is included. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        title: "Arrive in Manali",
        facts: ["2,050 m (6,726 ft)", "Hotel in Manali"],
        description:
          "Arrive in Manali, check into the hotel and spend the day resting and getting ready. In the evening, the expedition team runs a briefing and an equipment check.",
      },
      {
        day: 2,
        title: "Manali to Kaza",
        facts: ["Drive 185 to 200 km, 8 to 10 hrs", "Kaza, 3,800 m (12,467 ft)", "Hotel in Kaza"],
        description:
          "A long drive into Spiti through the Atal Tunnel, Gramphu, Chhatru, Batal and over Kunzum Pass. The green Himalayan valleys give way to the cold desert of Spiti. Rest at the hotel in Kaza.",
      },
      {
        day: 3,
        title: "Kaza to Kibber",
        facts: ["Drive 19 km, 45 to 60 min", "Kibber, 4,270 m (14,009 ft)", "Homestay in Kibber"],
        description:
          "After breakfast, a short drive to Kibber village, surrounded by rugged mountains and wide open land. A good first taste of life at high altitude. Check into the homestay and rest.",
      },
      {
        day: 4,
        title: "Acclimatisation day at Kibber",
        facts: ["Rest at 4,270 m", "Homestay in Kibber"],
        description:
          "A day for the body to adjust to the altitude, with a short, easy walk if the expedition leader thinks it is right. The team runs health checks and prepares for the trek ahead.",
      },
      {
        day: 5,
        title: "Kibber to Kanamo Base Camp",
        facts: ["4,270 m to about 4,700 to 4,800 m", "Trek about 7.5 km, 6 to 7 hrs", "Camping"],
        description:
          "The trek begins from Kibber across the barren slopes of Spiti, gaining height gradually with wide views of the surrounding ranges. Reach base camp, settle into the tents and rest.",
      },
      {
        day: 6,
        title: "Base camp to summit camp",
        facts: ["To about 5,100 to 5,200 m", "Trek about 2.5 km", "Camping"],
        description:
          "After breakfast, a climb to summit camp over ground that grows rockier and more exposed. Rest and prepare equipment for the summit attempt.",
      },
      {
        day: 7,
        title: "Summit Kanamo (5,964 m), return to base camp",
        facts: ["Summit 5,964 m (19,567 ft)", "About 7 to 8 km, 8 to 12 hrs", "Early start"],
        description:
          "An early start for the summit, over rocky slopes, loose scree and possible snow, led by the expedition leader. From the top, wide views of the Trans-Himalayan ranges. We descend carefully past summit camp to base camp, depending on conditions.",
      },
      {
        day: 8,
        title: "Base camp to Kibber, drive to Kaza",
        facts: ["Trek about 7.5 km, 3 to 4 hrs", "Drive 19 km", "Hotel in Kaza"],
        description:
          "Back down the same trail to Kibber, where the vehicle takes us to Kaza. A hotel night to relax after the expedition.",
      },
      {
        day: 9,
        title: "Kaza to Manali",
        facts: ["Drive 185 to 200 km, 8 to 10 hrs"],
        description:
          "After breakfast, the drive back to Manali over Kunzum Pass and through the Atal Tunnel, where the expedition ends.",
      },
    ],
    inclusions: [
      "Hotel in Manali (1 night).",
      "Hotel in Kaza (2 nights).",
      "Homestay in Kibber (2 nights).",
      "Camping during the expedition (3 nights).",
      "Meals as per the expedition meal plan.",
      "Transport from Manali to Kaza and back, and between Kaza and Kibber.",
      "Experienced expedition leader and local support team.",
      "Tents and sleeping arrangements while camping.",
      "Kitchen and dining arrangements on the trek.",
      "Trekking and camping equipment.",
      "First-aid kit and emergency oxygen.",
      "Required permits and permissions, confirmed before departure.",
      "Safety briefing and expedition coordination.",
    ],
    exclusions: [
      "Travel to Manali from your hometown.",
      "Personal trekking clothing, shoes and backpacks.",
      "Personal medicines and toiletries.",
      "Travel and high-altitude evacuation insurance.",
      "Extra hotel nights caused by delays.",
      "Personal expenses and extra snacks.",
      "Meals not listed in the package.",
      "Rescue and evacuation costs.",
      "Tips for guides, drivers and support staff.",
      "GST, where applicable.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "Snow, strong winds and sudden weather changes can affect the summit attempt. The expedition leader decides on the day whether it is safe to go.",
    ],
    faqs: [
      {
        q: "Do I need mountaineering experience?",
        a: "No formal course is needed, but previous high-altitude trekking is strongly recommended. Summit day is 8 to 12 hours over scree, rock and possible snow, and the expedition leader guides you through it.",
      },
      {
        q: "Why two nights in Kibber?",
        a: "Kibber is at 4,270 m. A rest and acclimatisation day there, with health checks, helps your body adjust before base camp and the summit.",
      },
      {
        q: "How long is the drive to Spiti?",
        a: "Manali to Kaza is about 185 to 200 km through the Atal Tunnel and over Kunzum Pass, 8 to 10 hours each way. Mountain roads are slow, so it takes a full day.",
      },
    ],
    heroImage: tripImages["kanamo-peak-expedition"].hero,
    galleryImages: tripImages["kanamo-peak-expedition"].gallery,
  },
];
