import { page } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
export const dynamicParams = false;
export default function EnglishLanding() { const data = page("en"); return data ? <ContentPage page={data}/> : null; }
