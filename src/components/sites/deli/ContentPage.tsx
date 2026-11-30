import Image from "next/image";
import type { ContentPage } from "@/lib/content";
import ContactForm from "@/components/sites/deli/ContactForm";

export default function ContentPage({ page }: { page: ContentPage }) {
  return <main><section className="mx-auto max-w-7xl px-5 py-10 md:py-16">{page.sections.map((section, i) => <section key={i} className="mb-10 rounded-2xl bg-white px-0 py-3 md:px-4"><div className="grid gap-7 sm:grid-cols-2">{section.blocks.map((b, j) => {
    if (b.type === "heading") { const Tag = `h${Math.min(b.level ?? 2, 4)}` as "h2"; return <Tag key={j} className="col-span-full text-2xl font-bold text-[#3d5700] md:text-3xl">{b.text}</Tag>; }
    if (b.type === "image" && b.src) return <div key={j} className="relative min-h-48 overflow-hidden rounded-xl bg-[#fff9e5]"><Image src={b.src} alt={b.alt ?? ""} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain" /></div>;
    if (b.type === "link") return <a key={j} href={b.href} className="font-semibold text-[#3d5700] underline">{b.text}</a>;
    return <p key={j} className="text-base leading-8 text-[#414141]">{b.text}</p>;
  })}</div></section>)}</section>{page.body && <article className="mx-auto max-w-4xl px-5 py-10 text-base leading-8 text-[#414141] [&_h2]:my-5 [&_h2]:text-2xl [&_p]:my-4 [&_img]:h-auto [&_img]:max-w-full" dangerouslySetInnerHTML={{ __html: page.body }} />}{page.hasForm && <ContactForm/>}</main>;
}
