/**
 * Tests for buildPersonJsonLd().
 * worksFor must appear only when a current employer is configured.
 */

import { buildPersonJsonLd } from "@/app/lib/personJsonLd";
import type { SitePerson } from "@/app/site.config";

const basePerson: SitePerson = {
  name: "Jane Doe",
  title: "Engineer",
  location: "Somewhere",
  profilePhoto: "/photo.jpg",
  knowsAbout: ["Java"],
};

describe("buildPersonJsonLd()", () => {
  it("omits worksFor when there is no current employer", () => {
    const jsonLd = buildPersonJsonLd({
      person: basePerson,
      siteUrl: "https://example.com",
      sameAs: [],
    });

    expect(jsonLd).not.toHaveProperty("worksFor");
  });

  it("includes worksFor as an Organization when a current employer is set", () => {
    const jsonLd = buildPersonJsonLd({
      person: { ...basePerson, currentEmployer: "Acme" },
      siteUrl: "https://example.com",
      sameAs: [],
    });

    expect(jsonLd).toHaveProperty("worksFor", { "@type": "Organization", name: "Acme" });
  });

  it("maps the core person fields and builds the image URL from the site URL", () => {
    const jsonLd = buildPersonJsonLd({
      person: basePerson,
      siteUrl: "https://example.com",
      sameAs: ["https://github.com/jane"],
    });

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Jane Doe",
      url: "https://example.com",
      image: "https://example.com/photo.jpg",
      jobTitle: "Engineer",
      knowsAbout: ["Java"],
      sameAs: ["https://github.com/jane"],
    });
  });
});
