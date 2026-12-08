import type { Trip } from "@/types";
import { tripImages } from "@/config/images";
import { reachManali } from "./shared";

// Itineraries, inclusions and exclusions come from the Unscaled Himalaya itinerary PDFs.
// TODO: verify with guides: altitudes, best season, fitness and FAQ text (season and access researched online).

export const dayHikes: Trip[] = [
  {
    slug: "kanyal-dhungri-trail",
    name: "Kanyal to Dhungri Trail",
    category: "day-hike",
    featured: true,
    order: 1,
    region: "Manali",
    route: "Kanyal to Hadimba Temple",
    durationDays: 1,
    // TODO: verify with guides: highest point of the trail (no published figure found).
    maxAltitudeM: 2300,
    maxAltitudeFt: 7550,
    difficulty: "Easy",
    pricePerPersonINR: 2200,
    shortDescription: "A gentle half-day walk through villages, orchards and deodar forest to Hadimba Temple.",
    overview: [
      "A half-day walk on the edge of Manali, from Kanyal village through apple orchards, traditional houses and deodar and pine forest to Dhungri. It is a quiet way to see village life and the valley away from the busy town streets.",
      "The trail ends at Hadimba Devi Temple, built in 1553 in an old deodar forest and known for its tiered wooden pagoda roof. Time to explore the temple is built into the morning.",
    ],
    bestSeason:
      "March to June and September to November for clear, mild days. It also works in winter when the trail is free of heavy snow. Expect wet paths in July and August.",
    fitnessLevel:
      "Easy. About 5 km over 3 to 4 hours on village and forest paths, suitable for families and anyone who walks regularly.",
    howToReach: `We drive 7 km from Manali to Kanyal village; the walk ends at Hadimba Devi Temple, about 2 km from Mall Road. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        label: "8:30 AM",
        title: "Drive from Manali to Kanyal",
        facts: ["Drive 7 km"],
        description:
          "After an early breakfast we drive to Kanyal village through orchards and old Himalayan houses, meet the trek leader and get ready for the walk.",
      },
      {
        day: 2,
        label: "9:00 AM",
        title: "Walk from Kanyal towards Dhungri",
        facts: ["Walk 4.8 to 5 km, 3 to 4 hrs"],
        description:
          "After a short briefing we set off on quiet mountain paths through deodar and pine forest, well away from the busy streets of Manali.",
      },
      {
        day: 3,
        label: "12:30 PM",
        title: "Reach Dhungri and Hadimba Devi Temple",
        description:
          "The trail comes out at Dhungri, home to Hadimba Devi Temple among tall deodar trees. We explore the temple and its surroundings.",
      },
      {
        day: 4,
        label: "1:30 PM",
        title: "Time at the temple",
        description: "Free time to look at the wooden architecture, learn about its history and take photographs in the Dhungri forest.",
      },
      {
        day: 5,
        label: "2:30 PM",
        title: "Return to Manali",
        description: "The walk ends and we head back into Manali town.",
      },
    ],
    inclusions: [
      "Transport from Manali to Kanyal.",
      "Experienced trek leader.",
      "Packed lunch.",
      "First-aid kit.",
      "Trek assistance.",
    ],
    exclusions: [
      "Personal expenses.",
      "Meals other than the packed lunch.",
      "Additional transport.",
      "Entry fees, if any.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "Wear comfortable shoes with good grip, and carry water, sunglasses, sunscreen, a light jacket, rain protection and any personal medication.",
      "Timings may change with weather and trail conditions.",
    ],
    faqs: [
      {
        q: "Is this walk suitable for children and older travellers?",
        a: "Yes. It is an easy walk on village and forest paths with no steep climbs, and the pace is relaxed.",
      },
      {
        q: "Do we come back to the start?",
        a: "No. The walk is one way from Kanyal and ends at Hadimba Devi Temple, a short distance from Mall Road.",
      },
      {
        q: "What time does it start?",
        a: "We leave Manali at 8:30 AM and finish around 2:30 PM.",
      },
    ],
    heroImage: tripImages["kanyal-dhungri-trail"].hero,
    galleryImages: tripImages["kanyal-dhungri-trail"].gallery,
  },
  {
    slug: "lama-dugh-day-hike",
    name: "Lama Dugh Day Hike",
    category: "day-hike",
    featured: true,
    order: 2,
    region: "Manali",
    route: "Manali to Manali",
    durationDays: 1,
    maxAltitudeM: 3170,
    maxAltitudeFt: 10400,
    difficulty: "Easy",
    pricePerPersonINR: 2200,
    shortDescription: "A full day from Manali up through deodar forest to an open meadow with views of Deo Tibba.",
    overview: [
      "Lama Dugh is a wide meadow above Manali, ringed by deodar trees and mountains. The hike climbs from near Hadimba Temple through deodar and oak forest until the trees open onto the grassland.",
      "On a clear day you can see Deo Tibba and Indrasan from the meadow. It is a good day out for anyone who wants real mountain views without camping.",
    ],
    bestSeason:
      "May to June and September to October for clear views. October to December can bring snow to the meadow; July and August are wet.",
    fitnessLevel:
      "Easy to moderate. It is a long day of about 14 to 16 km round trip with a steady climb of over 1,000 m, so you should be comfortable walking for 7 to 8 hours.",
    howToReach: `The hike starts and ends on foot in Manali; we meet at a central point at 7:30 AM. ${reachManali}`,
    itinerary: [
      {
        day: 1,
        label: "7:30 AM",
        title: "Meet in Manali",
        description: "Meet your trek leader at the meeting point for a short briefing and equipment check.",
      },
      {
        day: 2,
        label: "8:00 AM",
        title: "Start the hike",
        facts: ["14 to 16 km round trip"],
        description:
          "We climb through forest near Dhungri and Hadimba Temple, then through dense deodar and oak with views opening over the valley.",
      },
      {
        day: 3,
        label: "12:00 PM",
        title: "Reach Lama Dugh meadow",
        facts: ["About 3,170 m (10,400 ft)"],
        description: "Arrive at the meadow. Time to explore the open grassland and take in the Himalayan views.",
      },
      {
        day: 4,
        label: "1:00 PM",
        title: "Lunch and rest",
        description: "A packed lunch in the meadow and time to rest.",
      },
      {
        day: 5,
        label: "1:30 PM",
        title: "Begin the descent",
        description: "We walk back down to Manali on the same forest trail.",
      },
      {
        day: 6,
        label: "4:00 PM",
        title: "Back in Manali",
        description: "We reach Manali between 4:00 and 4:30 PM.",
      },
    ],
    inclusions: [
      "Experienced local trek leader.",
      "Packed lunch.",
      "Trekking assistance.",
      "Basic first-aid support.",
      "Forest and trail guidance.",
    ],
    exclusions: [
      "Personal expenses.",
      "Transport to and from the starting point, unless specified.",
      "Meals other than the packed lunch.",
      "Anything not listed under inclusions.",
    ],
    notes: [
      "Wear comfortable shoes with good grip, and carry water, sunglasses, sunscreen, a light jacket, rain protection and any personal medication.",
      "Timings may change with weather and trail conditions.",
    ],
    faqs: [
      {
        q: "Is Lama Dugh the same meadow used on the Rani Sui and Khanpari Tibba treks?",
        a: "Yes. Both of those treks camp at Lama Dugh. This day hike goes up to the meadow and back in one day.",
      },
      {
        q: "How long is the hike?",
        a: "About 14 to 16 km round trip, usually from 8 AM to around 4:30 PM.",
      },
      {
        q: "Can I do it in winter?",
        a: "Often yes, but the upper trail and the meadow can be under snow from October to December, which makes it slower. Ask us about conditions for your dates.",
      },
    ],
    heroImage: tripImages["lama-dugh-day-hike"].hero,
    galleryImages: tripImages["lama-dugh-day-hike"].gallery,
  },
];
