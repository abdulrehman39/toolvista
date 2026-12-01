import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS, getToolBySlug } from "@/config/site";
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
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.description,
    keywords: tool.keywords,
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
