"use client";
import { useState } from "react";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return <form className="mx-auto my-12 grid max-w-3xl gap-4 rounded-2xl bg-[#fff9e5] p-6 md:grid-cols-2 md:p-10" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
    <h2 className="md:col-span-2 text-2xl font-bold text-[#3d5700]">Liên hệ với Déli</h2>
    <label className="grid gap-2">Họ và tên<input required name="name" autoComplete="name" className="rounded-lg border border-[#d9dfc8] bg-white px-4 py-3"/></label>
    <label className="grid gap-2">Số điện thoại<input required name="phone" type="tel" autoComplete="tel" className="rounded-lg border border-[#d9dfc8] bg-white px-4 py-3"/></label>
    <label className="grid gap-2 md:col-span-2">Email<input name="email" type="email" autoComplete="email" className="rounded-lg border border-[#d9dfc8] bg-white px-4 py-3"/></label>
    <label className="grid gap-2 md:col-span-2">Nội dung<textarea required name="message" rows={4} className="rounded-lg border border-[#d9dfc8] bg-white px-4 py-3"/></label>
    <div className="md:col-span-2"><button className="rounded-full bg-[#faa624] px-7 py-3 font-bold text-white">Gửi thông tin</button>{sent && <p role="status" className="mt-3 text-[#3d5700]">Cảm ơn bạn đã liên hệ Déli.</p>}</div>
  </form>;
}
