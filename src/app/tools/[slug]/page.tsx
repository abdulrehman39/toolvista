import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG, TOOLS, getToolBySlug } from "@/config/site";
import { TOOL_DOCS } from "@/config/tool-docs";
import { ToolLayout } from "@/components/ToolLayout";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const doc = TOOL_DOCS[slug];
  if (!tool) return {};

  const url = `${SITE_CONFIG.domain}/tools/${tool.slug}`;
  const pageTitle = doc?.seoTitle || tool.name;
  const pageDesc = doc?.seoDescription || tool.description;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [...tool.keywords, "free online tool", "toolvista"],
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_CONFIG.name,
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: pageDesc,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${tool.name} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: pageDesc,
      images: ["/og-image.png"],
    },
  };
}

export default async function DynamicToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const doc = TOOL_DOCS[slug];

  if (!tool || !doc) {
    notFound();
  }

  return (
    <ToolLayout
      tool={tool}
      guideTitle={doc.guideTitle}
      guideParagraphs={doc.guideParagraphs}
      formulaBox={doc.formulaBox}
      steps={doc.steps}
      faqs={doc.faqs}
    >
      <ToolRenderer slug={slug} />
    </ToolLayout>
  );
}
