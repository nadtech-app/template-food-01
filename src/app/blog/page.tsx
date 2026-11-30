import { page } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
export default function Blog() { const data = page("blog"); return data ? <ContentPage page={data}/> : null; }
