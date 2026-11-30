import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScriptRunner } from "@/components/sites/deli/script-runner";
import { allSlugs, getPage } from "@/lib/pages";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allSlugs().map((s) => ({ slug: s ? s.split("/") : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage(((await params).slug ?? []).join("/"));
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: Props) {
  const page = getPage(((await params).slug ?? []).join("/"));
  if (!page) notFound();
  return (
    <>
      {page.styles.map((s, i) =>
        s.href ? (
          <link key={i} rel="stylesheet" href={s.href} precedence="deli" />
        ) : (
          <style key={i} dangerouslySetInnerHTML={{ __html: s.inline ?? "" }} />
        ),
      )}
      <div className={page.bodyClass} dangerouslySetInnerHTML={{ __html: page.body }} />
      <ScriptRunner scripts={page.scripts} bodyClass={page.bodyClass} />
    </>
  );
}
