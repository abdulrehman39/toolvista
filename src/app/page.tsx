import React, { Suspense } from "react";
import { SITE_CONFIG, TOOLS } from "@/config/site";
import { HomeExplorer } from "@/components/HomeExplorer";

export default function HomePage() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.name,
        alternateName: [
          "ToolVista App",
          "ToolVista Online Tools",
          "toolvista.app",
        ],
        url: SITE_CONFIG.domain,
        email: SITE_CONFIG.contactEmail,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.domain}/og-image.png`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.name,
        alternateName: "ToolVista Free Online Tools",
        description:
          "ToolVista offers 33+ fast, free, and 100% browser-private online tools including PDF Invoice Generator, Merge & Split PDF, EMI & Loan Calculator, PayPal/Stripe Fee Calculator, Passport Photo Maker, Image Compressor, QR Code Generator, and Developer Utilities.",
        publisher: {
          "@id": `${SITE_CONFIG.domain}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_CONFIG.domain}/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "ToolVista Free Online Tools Directory",
        numberOfItems: TOOLS.length,
        itemListElement: TOOLS.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          description: tool.description,
          url: `${SITE_CONFIG.domain}/tools/${tool.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Suspense fallback={null}>
        <HomeExplorer />
      </Suspense>
    </>
  );
}
