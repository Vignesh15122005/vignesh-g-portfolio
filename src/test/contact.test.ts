import { describe, expect, it } from "vitest";
import { contactSchema, emailFallback, projectTypes } from "@/lib/contact";

const valid = { name: "Client", email: "client@example.com", projectType: "Portfolio website" as const, message: "I need a portfolio website." };
describe("Contact requirements", () => {
  it("requires a name", () => expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false));
  it("requires a valid email", () => expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false));
  it("requires a message", () => expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false));
  it("permits exactly the five specified project types", () => { expect(projectTypes).toEqual(["Portfolio website", "Business website", "Web application", "Recruitment or collaboration", "Other"]); expect(contactSchema.safeParse({ ...valid, projectType: "Unlisted" }).success).toBe(false); });
  it("addresses the fallback to Vignesh and encodes user text", () => { const url = emailFallback({ ...valid, message: "A & B?\nDetails" }); expect(url.startsWith("mailto:vigneshg1512@gmail.com?")).toBe(true); expect(url).toContain("A%20%26%20B%3F%0ADetails"); });
});