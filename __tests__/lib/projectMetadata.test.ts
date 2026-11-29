/**
 * Tests for buildProjectMetadata(): per-project page metadata.
 */

import { buildProjectMetadata } from "@/app/lib/projectMetadata";
import { projects } from "@/app/data/projects";
import { siteConfig } from "@/app/site.config";

describe("buildProjectMetadata()", () => {
  const project = projects[0];
  const metadata = buildProjectMetadata(project, project.slug);

  it("uses the project title and description", () => {
    expect(metadata.title).toBe(project.title);
    expect(metadata.description).toBe(project.description);
  });

  it("sets the canonical URL and Open Graph URL from the slug", () => {
    const url = `${siteConfig.seo.url}/projects/${project.slug}`;
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.openGraph).toMatchObject({ type: "article", url });
  });

  it("titles social previews with the owner's name", () => {
    expect(metadata.openGraph?.title).toBe(`${project.title} | Shrikant Havale`);
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: `${project.title} | Shrikant Havale`,
    });
  });
});
