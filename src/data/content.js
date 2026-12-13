import {
  Home,
  DoorClosed,
  Users,
  Map,
  MapPin,
  Compass,
  Navigation,
  Tag,
  Moon,
  CalendarCheck,
  MessageSquareText,
  TrendingUp,
  Building2,
} from "lucide-react";

const px = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const img = {
  heroCabin: (w = 900, h = 1200) => px(14018403, w, h),
  forestCabin: (w = 600, h = 600) => px(27777828, w, h),
  woodCabin: (w = 600, h = 600) => px(6184255, w, h),
  apartment: (w = 1000, h = 800) => px(18470969, w, h),
  livingRoom: (w = 800, h = 600) => px(8089172, w, h),
  privateRoom: (w = 900, h = 800) => px(5644277, w, h),
  sunnyBedroom: (w = 600, h = 600) => px(3847560, w, h),
  sharedRoom: (w = 900, h = 800) => px(4907199, w, h),
  sharedRoom2: (w = 600, h = 600) => px(7969098, w, h),
};

/** Canonical class labels the backend is expected to predict. */
export const categories = {
  "Entire home/apt": {
    key: "entire",
    label: "Entire home/apt",
    short: "Entire Home / Apartment",
    tagline: "Your own space, your own experience.",
    description:
      "A whole place to yourself — the entire home or apartment is yours for the duration of the stay, from the front door to the kitchen.",
    badge: "Whole place to yourself",
    image: (w, h) => img.apartment(w, h),
    Icon: Home,
    accent: "#E4EADD",
    deep: "#263D30",
  },
  "Private room": {
    key: "private",
    label: "Private room",
    short: "Private Room",
    tagline: "A private space within a shared property.",
    description:
      "Your own room to close the door on, within a property that other people may also be using — private where it counts, shared where it's convenient.",
    badge: "Your room, a shared home",
    image: (w, h) => img.privateRoom(w, h),
    Icon: DoorClosed,
    accent: "#EAE5D9",
    deep: "#3b4d3f",
  },
  "Shared room": {
    key: "shared",
    label: "Shared room",
    short: "Shared Room",
    tagline: "An open and social accommodation experience.",
    description:
      "An open, social way to stay — the sleeping space is shared with other guests, which makes for a more communal experience.",
    badge: "Beds in a shared space",
    image: (w, h) => img.sharedRoom(w, h),
    Icon: Users,
    accent: "#A8B99F",
    deep: "#263D30",
  },
};

export const categoryList = Object.values(categories);

/** The ten model features, grouped. Explanations are deliberately plain-language. */
export const featureGroups = [
  {
    id: "A",
    title: "Location",
    blurb: "Where the listing sits on the map.",
    tint: "bg-mist",
    features: [
      {
        name: "Neighbourhood Group",
        code: "neighbourhood_group",
        Icon: Map,
        text: "The broader area the listing belongs to — Bronx, Brooklyn, Manhattan, Queens or Staten Island.",
      },
      {
        name: "Neighbourhood",
        code: "neighbourhood",
        Icon: Building2,
        text: "The specific local area around the listing, which gives a stay its surroundings and setting.",
      },
      {
        name: "Latitude",
        code: "latitude",
        Icon: Compass,
        text: "How far north or south the listing sits on the map.",
      },
      {
        name: "Longitude",
        code: "longitude",
        Icon: Navigation,
        text: "How far east or west the listing sits. Together with latitude, it pins down the exact spot.",
      },
    ],
  },
  {
    id: "B",
    title: "Property",
    blurb: "The terms attached to a stay.",
    tint: "bg-sand",
    features: [
      {
        name: "Price",
        code: "price",
        Icon: Tag,
        text: "The listed price for the stay, as set by the host.",
      },
      {
        name: "Minimum Nights",
        code: "minimum_nights",
        Icon: Moon,
        text: "The fewest nights a guest is asked to book in one go.",
      },
      {
        name: "Availability",
        code: "availability_365",
        Icon: CalendarCheck,
        text: "How many days across the year (0 to 365) the listing is open for booking.",
      },
    ],
  },
  {
    id: "C",
    title: "Listing Activity",
    blurb: "How the listing shows up over time.",
    tint: "bg-white",
    features: [
      {
        name: "Number of Reviews",
        code: "number_of_reviews",
        Icon: MessageSquareText,
        text: "The total number of reviews guests have left for the listing.",
      },
      {
        name: "Reviews per Month",
        code: "reviews_per_month",
        Icon: TrendingUp,
        text: "On average, how many new reviews the listing receives each month.",
      },
      {
        name: "Host Listings Count",
        code: "calculated_host_listings_count",
        Icon: Building2,
        text: "How many listings the same host manages in total.",
      },
    ],
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "categories", label: "Categories" },
  { id: "predict", label: "Predict" },
  { id: "about", label: "About" },
];

export { MapPin };
