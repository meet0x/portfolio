import { portfolio } from "@/data/portfolio";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site";

export function buildHomeStructuredData() {
  const siteUrl = getSiteUrl();
  const imageUrl = getAbsoluteUrl(portfolio.avatarPath);
  const sameAs = [
    portfolio.links.github.href,
    portfolio.links.linkedin.href,
    portfolio.links.x.href,
    portfolio.links.website.href,
    portfolio.links.leetcode.href,
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: portfolio.name,
        alternateName: [
          portfolio.fullName,
          portfolio.handle,
          "Meet Shah AI",
          "Meet Shah AI Engineer",
        ],
        url: siteUrl,
        image: imageUrl,
        jobTitle: portfolio.roleLine,
        description: portfolio.bio.replaceAll("**", ""),
        email: `mailto:${portfolio.email}`,
        telephone: portfolio.phone,
        award: portfolio.awards.map((a) => a.replaceAll("**", "")),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Vishwakarma Institute of Technology, Pune",
            sameAs: "https://www.vit.edu/",
          },
          {
            "@type": "EducationalOrganization",
            name: "AISSMS Polytechnic, Pune",
          },
        ],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "AI Engineer & Full-Stack Software Engineer",
            occupationLocation: { "@type": "City", name: "Pune" },
          },
          {
            "@type": "Occupation",
            name: "AI Engineer",
            occupationLocation: { "@type": "City", name: "Pune" },
          },
        ],
        hasCredential: portfolio.certifications.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
          dateCreated: String(cert.year),
        })),
        knowsAbout: [
          "Artificial Intelligence",
          "Large Language Models",
          "LLM Verification",
          "Multi-Agent Systems",
          "RAG Pipelines",
          "Python",
          "TypeScript",
          "Next.js",
          "Flutter",
          "Firebase",
          "REST APIs",
          "Data Intelligence",
          "Technical Operations",
          "Business Operations",
          "Business Development",
          "Systems Design",
          "Consulting",
          "Strategy",
          "Product Engineering",
          "Finance & Risk Operations",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: `${portfolio.name} — Portfolio`,
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: portfolio.seo.title,
        description: portfolio.seo.description,
        primaryImageOfPage: imageUrl,
        mainEntity: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Selected Software & AI Engineering Projects",
        itemListElement: portfolio.projects.map((proj, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: proj.name,
            description: proj.summary,
            codeRepository: proj.repoUrl,
            programmingLanguage: proj.stack,
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      },
    ],
  };
}
