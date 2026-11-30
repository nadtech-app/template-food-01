import { page } from "@/lib/content";
import ContentPage from "@/components/sites/deli/ContentPage";
export default function Home() { const data = page(""); return data ? <ContentPage page={data}/> : null; }
