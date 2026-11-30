import { notFound } from "next/navigation";
import { page, slugs } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
export const dynamicParams = false;
export function generateStaticParams() { return slugs().filter((s) => s.startsWith("san_pham/")).map((s) => ({ slug: s.split("/")[1] })); }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) { const data = page(`san_pham/${(await params).slug}`); if (!data) notFound(); return <ContentPage page={data}/>; }
