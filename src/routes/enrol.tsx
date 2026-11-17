import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ENROL_PAYMENT_URLS } from "@/components/site/content";

const title = "Enrol in the Paid Program | Shweta Gupta";
const description =
  "Choose your current location to continue to the paid program enrolment payment page.";

export const Route = createFileRoute("/enrol")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnrolPage,
});

type EnrolLocation = keyof typeof ENROL_PAYMENT_URLS;

function EnrolPage() {
  const [location, setLocation] = useState<EnrolLocation | "">("");

  const continueToPayment = () => {
    if (!location) return;
    window.location.assign(ENROL_PAYMENT_URLS[location]);
  };

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" className="font-display text-sm font-semibold text-foreground">
            Shweta Gupta
          </Link>
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">
            Back to website
          </Link>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-20">
        <p className="eyebrow">Paid Program</p>
        <h1 className="mt-4 text-4xl font-bold">Enrol to Paid Program</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Select your current location to continue to the right payment page.
        </p>

        <div className="mt-10 max-w-md">
          <label htmlFor="current-location" className="mb-3 block text-sm font-medium">
            Current Location
          </label>
          <select
            id="current-location"
            value={location}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "india" || value === "uae" || value === "other") {
                setLocation(value);
              } else {
                setLocation("");
              }
            }}
            className="flex h-12 w-full cursor-pointer items-center justify-between rounded-lg border border-input bg-surface px-4 text-sm text-foreground outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">Choose your location</option>
            <option value="india">India</option>
            <option value="uae">UAE</option>
            <option value="other">US or any other country</option>
          </select>
          <Button
            type="button"
            disabled={!location}
            onClick={continueToPayment}
            className="btn-base btn-cyan mt-6 w-full"
          >
            Continue to Payment
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </section>
    </main>
  );
}