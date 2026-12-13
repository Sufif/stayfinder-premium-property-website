import { Building2, MessageSquareText, TrendingUp } from "lucide-react";
import NumberField from "./NumberField";
import FloatingFormCard from "./FloatingFormCard";

/** Group D — number of reviews, reviews per month, host listings count. */
export default function ListingStatistics({ values, errors, onChange }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <FloatingFormCard rotate={0.8} tone="white">
        <NumberField
          name="number_of_reviews"
          label="Number of reviews"
          icon={MessageSquareText}
          step="1"
          min="0"
          placeholder="0"
          helper="Total reviews the listing has received. Whole numbers, 0 or more."
          value={values.number_of_reviews}
          onChange={(v) => onChange("number_of_reviews", v)}
          error={errors.number_of_reviews}
        />
      </FloatingFormCard>
      <FloatingFormCard rotate={-1} delay={0.1} tone="mist" className="md:translate-y-6">
        <NumberField
          name="reviews_per_month"
          label="Reviews per month"
          icon={TrendingUp}
          suffix="/ month"
          step="any"
          min="0"
          placeholder="0.00"
          helper="Average new reviews each month. Decimals and zero are accepted."
          value={values.reviews_per_month}
          onChange={(v) => onChange("reviews_per_month", v)}
          error={errors.reviews_per_month}
        />
      </FloatingFormCard>
      <FloatingFormCard rotate={0.5} delay={0.2} tone="sand" className="md:col-span-2 md:max-w-md">
        <NumberField
          name="calculated_host_listings_count"
          label="Host listings count"
          icon={Building2}
          suffix="listings"
          step="1"
          min="1"
          placeholder="1"
          helper="How many listings the same host manages. At least 1."
          value={values.calculated_host_listings_count}
          onChange={(v) => onChange("calculated_host_listings_count", v)}
          error={errors.calculated_host_listings_count}
        />
      </FloatingFormCard>
    </div>
  );
}
