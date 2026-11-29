import type { Review } from "@/types";
import { reviewerPhotos } from "@/config/images";

// TODO: replace with real content and reviewers' own photos. These are placeholder reviews and must not go live as-is.
export const reviews: Review[] = [
  {
    quote:
      "It was my first proper trek and I was nervous about the lake day. Our guide set a pace everyone could keep, went through the plan each evening and made sure we all reached the lake together.",
    name: "Aarav S.",
    photo: reviewerPhotos.aarav,
    trip: "Bhrigu Lake Trek",
  },
  {
    quote:
      "Warm tents, hot food at every camp and a team that clearly knows the valley. The plan we were sent before booking matched the trek day for day, so there were no surprises at all.",
    name: "Meera K.",
    photo: reviewerPhotos.meera,
    trip: "Beas Kund Trek",
  },
  {
    quote:
      "The acclimatisation days felt slow at the time, but they are why all of us reached the summit. Summit night was long and cold, and the guides stayed calm and careful the whole way.",
    name: "Rohan D.",
    photo: reviewerPhotos.rohan,
    trip: "Friendship Peak Expedition",
  },
];
