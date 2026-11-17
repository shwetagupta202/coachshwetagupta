import { describe, expect, it } from "bun:test";
import { ENROL_PAYMENT_URLS } from "../src/components/site/content.ts";

describe("paid program enrolment payment links", () => {
  it("uses the India payment page", () => {
    expect(ENROL_PAYMENT_URLS.india).toBe("https://ai.coachshwetagupta.com/paymentlink");
  });

  it("uses the UAE payment page", () => {
    expect(ENROL_PAYMENT_URLS.uae).toBe("https://rzp.io/rzp/W5j1yNc");
  });

  it("uses the US and other-countries payment page", () => {
    expect(ENROL_PAYMENT_URLS.other).toBe("https://rzp.io/rzp/N9ncJgm");
  });
});