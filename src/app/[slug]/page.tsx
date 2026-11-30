import { notFound } from "next/navigation";
import { page, slugs } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
export const dynamicParams = false;
export function generateStaticParams() { return slugs().filter((s) => s && !s.includes("/") && !["en", "blog"].includes(s)).map((slug) => ({ slug })); }
export default async function StaticContent({ params }: { params: Promise<{ slug: string }> }) { const data = page((await params).slug); if (!data) notFound(); return <ContentPage page={data}/>; }
