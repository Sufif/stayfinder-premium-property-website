import { neighbourhoodGroups } from "../data/neighbourhoodGroups";
import { neighbourhoods } from "../data/neighbourhoods";

export const initialValues = {
  neighbourhood_group: "",
  neighbourhood: "",
  // Lat/long start as null: the training dataset is not accessible here, so we do
  // not invent defaults. The user must move each slider before submitting.
  latitude: null,
  longitude: null,
  price: "",
  minimum_nights: "",
  availability_365: "",
  number_of_reviews: "",
  reviews_per_month: "",
  calculated_host_listings_count: "",
};

const isBlank = (v) => v === "" || v === null || v === undefined || (typeof v === "string" && v.trim() === "");
const num = (v) => (typeof v === "number" ? v : Number(String(v).trim()));

const required = "This field is required.";

export const rules = {
  neighbourhood_group: (v) =>
    isBlank(v) ? "Choose a neighbourhood group." : neighbourhoodGroups.includes(v) ? null : "Choose one of the listed groups.",
  neighbourhood: (v) =>
    isBlank(v) ? "Choose a neighbourhood." : neighbourhoods.includes(v) ? null : "Choose one of the listed neighbourhoods.",
  latitude: (v) =>
    v === null || v === undefined
      ? "Move the latitude slider to set a value."
      : !Number.isFinite(v) || v < -90 || v > 90
        ? "Latitude must be between -90 and 90."
        : null,
  longitude: (v) =>
    v === null || v === undefined
      ? "Move the longitude slider to set a value."
      : !Number.isFinite(v) || v < -180 || v > 180
        ? "Longitude must be between -180 and 180."
        : null,
  price: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isFinite(n) && n > 0 ? null : "Enter a price greater than 0.";
  },
  minimum_nights: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isInteger(n) && n >= 0 ? null : "Enter a whole number, 0 or more.";
  },
  availability_365: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isInteger(n) && n >= 0 && n <= 365 ? null : "Enter a whole number from 0 to 365.";
  },
  number_of_reviews: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isInteger(n) && n >= 0 ? null : "Enter a whole number, 0 or more.";
  },
  reviews_per_month: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isFinite(n) && n >= 0 ? null : "Enter a number, 0 or more.";
  },
  calculated_host_listings_count: (v) => {
    if (isBlank(v)) return required;
    const n = num(v);
    return Number.isInteger(n) && n >= 1 ? null : "Enter a whole number, 1 or more.";
  },
};

export const steps = [
  { id: "location", label: "Location", fields: ["neighbourhood_group", "neighbourhood"] },
  { id: "coordinates", label: "Coordinates", fields: ["latitude", "longitude"] },
  { id: "property", label: "Property", fields: ["price", "minimum_nights", "availability_365"] },
  { id: "statistics", label: "Statistics", fields: ["number_of_reviews", "reviews_per_month", "calculated_host_listings_count"] },
];

export const allFields = steps.flatMap((s) => s.fields);

export function validateFields(values, fields = allFields) {
  const errors = {};
  fields.forEach((f) => {
    const e = rules[f](values[f]);
    if (e) errors[f] = e;
  });
  return errors;
}

/** Builds the exact request body; numeric fields are real JSON numbers. */
export function toPayload(values) {
  return {
    neighbourhood_group: values.neighbourhood_group,
    neighbourhood: values.neighbourhood,
    latitude: Number(values.latitude),
    longitude: Number(values.longitude),
    price: num(values.price),
    minimum_nights: num(values.minimum_nights),
    number_of_reviews: num(values.number_of_reviews),
    reviews_per_month: num(values.reviews_per_month),
    calculated_host_listings_count: num(values.calculated_host_listings_count),
    availability_365: num(values.availability_365),
  };
}
