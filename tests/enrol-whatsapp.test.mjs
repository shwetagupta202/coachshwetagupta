import { describe, expect, it } from "bun:test";
import { WHATSAPP_URL } from "../src/components/site/content.ts";

describe("paid program enrolment contact", () => {
  it("uses the website WhatsApp number", () => {
    expect(WHATSAPP_URL).toBe("https://wa.me/917738633354");
  });
});