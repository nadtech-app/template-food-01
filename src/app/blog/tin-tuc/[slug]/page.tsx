import { notFound } from "next/navigation";
import { page } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
const articleSlug = "deli-giai-phap-nguyen-lieu-fnb-dong-hanh-cung-sinh-vien-uef";
export const dynamicParams = false;
export function generateStaticParams() { return [{ slug: articleSlug }]; }
export default async function Article({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const data = slug === articleSlug ? page(`blog/tin-tuc/${slug}`) : undefined; if (!data) notFound(); return <ContentPage page={data}/>; }
