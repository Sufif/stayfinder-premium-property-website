import { CalendarCheck, Moon, Tag } from "lucide-react";
import NumberField from "./NumberField";
import FloatingFormCard from "./FloatingFormCard";

/** Group C — price, minimum nights, availability. */
export default function PropertyDetails({ values, errors, onChange }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <FloatingFormCard rotate={-0.8} className="md:col-span-2 md:max-w-md" tone="white">
        <NumberField
          name="price"
          label="Price"
          icon={Tag}
          prefix="$"
          suffix="USD"
          step="any"
          min="0"
          placeholder="0.00"
          helper="The listed price for the stay. Decimals are welcome."
          hint="Shown in US dollars, matching the NYC listings dataset."
          value={values.price}
          onChange={(v) => onChange("price", v)}
          error={errors.price}
        />
      </FloatingFormCard>
      <FloatingFormCard rotate={1} delay={0.1} tone="sand" className="md:translate-y-4">
        <NumberField
          name="minimum_nights"
          label="Minimum nights"
          icon={Moon}
          suffix="nights"
          step="1"
          min="0"
          placeholder="0"
          helper="The fewest nights a guest can book. Whole numbers only."
          value={values.minimum_nights}
          onChange={(v) => onChange("minimum_nights", v)}
          error={errors.minimum_nights}
        />
      </FloatingFormCard>
      <FloatingFormCard rotate={-0.6} delay={0.2} tone="mist">
        <NumberField
          name="availability_365"
          label="Availability"
          icon={CalendarCheck}
          suffix="of 365 days"
          step="1"
          min="0"
          max="365"
          placeholder="0"
          helper="Days per year the listing is open for booking (0 – 365)."
          value={values.availability_365}
          onChange={(v) => onChange("availability_365", v)}
          error={errors.availability_365}
        />
      </FloatingFormCard>
    </div>
  );
}
