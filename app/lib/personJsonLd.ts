import type { SitePerson } from "@/app/site.config";

type PersonJsonLdInput = {
  person: SitePerson;
  siteUrl: string;
  sameAs: string[];
};

/**
 * Builds the schema.org Person JSON-LD for the root layout.
 * worksFor is included only when a current employer is configured.
 */
export function buildPersonJsonLd({ person, siteUrl, sameAs }: PersonJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: siteUrl,
    image: `${siteUrl}${person.profilePhoto}`,
    jobTitle: person.title,
    ...(person.currentEmployer
      ? { worksFor: { "@type": "Organization", name: person.currentEmployer } }
      : {}),
    knowsAbout: person.knowsAbout,
    sameAs,
  };
}
