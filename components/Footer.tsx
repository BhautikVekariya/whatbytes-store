import Link from "next/link";
import {Facebook,Twitter,Instagram} from "lucide-react";
export default function Footer(){
  return <footer className="bg-navy text-white"><div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 sm:grid-cols-3">
    <div><h3 className="mb-3 text-lg font-bold">Filters</h3><p className="flex gap-4 text-sm"><Link href="/">All</Link><Link href="/?category=electronics">Electronics</Link></p><p className="mt-6 text-sm">© 2024 American</p></div>
    <div><h3 className="mb-3 text-lg font-bold">About Us</h3><p className="text-sm">About Us</p><p className="mt-2 text-sm">Contact</p></div>
    <div><h3 className="mb-3 text-lg font-bold">Follow Us</h3><div className="flex gap-3">{[Facebook,Twitter,Instagram].map((I,i)=><span key={i} className="rounded-full bg-btn p-2"><I size={18}/></span>)}</div></div>
  </div></footer>;
}
