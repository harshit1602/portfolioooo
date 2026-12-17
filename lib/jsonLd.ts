import { cases, closing, hero, links, report, site } from "@/content/content";

const id = (name: string) => `${site.url}/#${name}`;
const person = { "@id": id("person") };
const website = { "@id": id("website") };

/**
 * What the home page is, in schema.org terms: a profile page about Harshit, the site it belongs to, and
 * SitesforUX as work he made. Only facts that are also on the page, as Google asks.
 */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": id("page"),
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      isPartOf: website,
      mainEntity: person,
    },
    { "@type": "WebSite", ...website, url: site.url, name: site.name, alternateName: site.handle, inLanguage: "en", publisher: person },
    {
      "@type": "Person",
      ...person,
      name: site.name,
      /* The handle, so a search for iuxerharshit finds this site as Harshit Goyal's */
      alternateName: site.handle,
      url: site.url,
      image: `${site.url}${hero.photo.src}`,
      jobTitle: site.role,
      description: site.description,
      affiliation: { "@type": "CollegeOrUniversity", name: "IMT Ghaziabad" },
      knowsAbout: site.topics,
      seeks: { "@type": "Demand", name: closing.seeking },
      sameAs: [links.linkedin, links.medium].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": id(cases.sitesforux.title.toLowerCase()),
      url: links.sitesforux,
      name: cases.sitesforux.title,
      description: cases.sitesforux.preview.about,
      creator: person,
    },
  ],
};

export const reportJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${site.url}/report`,
  name: report.seo.title,
  description: report.seo.description,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", ...website, name: site.name, url: site.url },
  author: { "@type": "Person", ...person, name: site.name, url: site.url },
};
