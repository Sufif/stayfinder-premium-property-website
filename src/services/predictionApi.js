
/**
 * STAYFINDER — FastAPI client
 *
 * Backend: FastAPI
 * Endpoint: POST /predict
 * Default URL: http://127.0.0.1:8000
 *
 * Supports the actual backend response:
 * {
 *   "Predicted_room_type": "Entire home/apt",
 *   "Probability": {
 *     "Entire home/apt": 0.66,
 *     "Private room": 0.32,
 *     "Shared room": 0.02
 *   }
 * }
 */

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const CLASSES = [
  "Entire home/apt",
  "Private room",
  "Shared room",
];

// Custom API error
export class ApiError extends Error {
  constructor(kind, message, details) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.details = details;
  }
}

// Normalize class names
const normalise = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s+/g, " ")
    .trim();

// Accommodation class mapping
const CLASS_LOOKUP = {
  "entire home/apt": "Entire home/apt",
  "entire home": "Entire home/apt",
  "private room": "Private room",
  "shared room": "Shared room",
};

const toClass = (value) =>
  typeof value === "string"
    ? CLASS_LOOKUP[normalise(value)] ?? null
    : null;

// Prediction response keys
// Includes exact FastAPI field names
const PREDICTION_KEYS = [
  "Predicted_room_type",
  "predicted_room_type",
  "prediction",
  "predicted_class",
  "predicted_category",
  "predicted_label",
  "room_type",
  "category",
  "label",
  "class",
  "result",
  "output",
];

// Probability response keys
const PROBA_KEYS = [
  "Probability",
  "probability",
  "probabilities",
  "class_probabilities",
  "confidence_scores",
  "scores",
  "proba",
];

// Read class probabilities
function readProbabilities(data) {
  if (!data || typeof data !== "object") {
    return null;
  }

  for (const key of PROBA_KEYS) {
    const raw = data[key];

    if (!raw) continue;

    let entries = null;

    // Array probabilities with classes
    if (
      Array.isArray(raw) &&
      Array.isArray(data.classes) &&
      raw.length === data.classes.length
    ) {
      entries = data.classes.map((cls, i) => [
        cls,
        raw[i],
      ]);
    }

    // Dictionary probabilities (your FastAPI format)
    else if (
      !Array.isArray(raw) &&
      typeof raw === "object"
    ) {
      entries = Object.entries(raw);
    }

    if (!entries) continue;

    const mapped = entries
      .map(([name, value]) => [
        toClass(name),
        Number(value),
      ])
      .filter(
        ([name, value]) =>
          name &&
          Number.isFinite(value) &&
          value >= 0
      );

    if (mapped.length < 2) continue;

    const sum = mapped.reduce(
      (total, [, value]) => total + value,
      0
    );

    let scale = null;

    // Decimal probabilities: 0 to 1
    if (Math.abs(sum - 1) < 0.02) {
      scale = 100;
    }

    // Percentage probabilities: 0 to 100
    else if (Math.abs(sum - 100) < 2) {
      scale = 1;
    }

    if (scale === null) continue;

    return mapped
      .map(([label, value]) => ({
        label,
        percent: value * scale,
      }))
      .sort(
        (a, b) => b.percent - a.percent
      );
  }

  return null;
}

// Extract prediction from FastAPI response
export function extractPrediction(data) {
  let raw = null;

  if (typeof data === "string") {
    raw = data;
  }

  else if (
    Array.isArray(data) &&
    data.length === 1
  ) {
    raw =
      typeof data[0] === "string"
        ? data[0]
        : null;
  }

  else if (
    data &&
    typeof data === "object"
  ) {
    for (const key of PREDICTION_KEYS) {
      let value = data[key];

      if (
        Array.isArray(value) &&
        value.length === 1
      ) {
        value = value[0];
      }

      if (
        typeof value === "string" &&
        toClass(value)
      ) {
        raw = value;
        break;
      }
    }
  }

  const label = raw ? toClass(raw) : null;

  if (!label) {
    throw new ApiError(
      "format",
      "The server replied, but the response didn't contain a recognisable accommodation category.",
      JSON.stringify(data, null, 2)
    );
  }

  return {
    label,
    raw,
    probabilities: readProbabilities(data),
  };
}

// HTTP error messages
function httpMessage(status, body) {
  const detail =
    body && typeof body === "object"
      ? body.detail ?? body.message ?? body.error
      : null;

  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail
      .map(
        (item) =>
          `${
            Array.isArray(item.loc)
              ? item.loc
                  .filter((part) => part !== "body")
                  .join(".")
              : "input"
          }: ${item.msg}`
      )
      .join(" · ");
  }

  if (status === 404) {
    return "The /predict endpoint was not found on the server.";
  }

  if (status === 422) {
    return "The server rejected the submitted values.";
  }

  if (status >= 500) {
    return "The server hit an error while making the prediction.";
  }

  return `The server responded with status ${status}.`;
}

// Send prediction request to FastAPI
export async function predictProperty(
  payload,
  { signal } = {}
) {
  let response;

  try {
    response = await fetch(
      `${API_BASE_URL}/predict`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),

        signal,
      }
    );
  }

  catch (err) {
    if (err?.name === "AbortError") {
      throw err;
    }

    throw new ApiError(
      "network",
      `Couldn't reach the prediction service at ${API_BASE_URL}. Check that FastAPI is running and CORS allows this origin.`
    );
  }

  // Read server response
  const text = await response.text();

  let body = null;

  try {
    body = text ? JSON.parse(text) : null;
  }

  catch {
    body = text;
  }

  // Handle HTTP errors
  if (!response.ok) {
    throw new ApiError(
      "http",
      httpMessage(response.status, body),
      typeof body === "string"
        ? body
        : JSON.stringify(body, null, 2)
    );
  }

  // Extract prediction and probabilities
  return extractPrediction(body);
}

// Export classes
export { CLASSES };
