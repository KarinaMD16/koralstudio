import { socials } from "@/lib/apps";

const SITE_URL = "https://koralstudio.online";

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Koral Studio",
      alternateName: ["Koral Studio Apps", "koralstudioapps"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo/koral-studio-logo.png`,
      email: "info@koralstudio.online",
      description:
        "Estudio independiente de Costa Rica que crea apps simples y honestas.",
      address: {
        "@type": "PostalAddress",
        addressCountry: "CR",
      },
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Koral Studio",
      url: SITE_URL,
      inLanguage: "es",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
