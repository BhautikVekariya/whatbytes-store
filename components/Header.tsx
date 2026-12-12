"use client";
import Link from "next/link";
import {usePathname,useRouter,useSearchParams} from "next/navigation";
import {Search,ShoppingCart,User} from "lucide-react";
import {useCart} from "./Cart";
export default function Header(){
  const router=useRouter(),path=usePathname(),params=useSearchParams();
  const count=Object.values(useCart().items).reduce((a,b)=>a+b,0);
  const search=(q:string)=>{const s=new URLSearchParams(path==="/"?params.toString():"");q?s.set("q",q):s.delete("q");router.replace(`/?${s}`,{scroll:false})};
  return <header className="bg-brand text-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
    <Link href="/" className="text-3xl font-bold">Logo</Link>
    <label className="order-last flex w-full items-center gap-3 rounded-lg border border-white/40 px-3 py-2 md:order-none md:w-96">
      <Search size={18}/><input value={params.get("q")??""} onChange={e=>search(e.target.value)} placeholder="Search for products..." className="w-full bg-transparent outline-none placeholder:text-white/80"/>
    </label>
    <div className="flex items-center gap-3">
      <Link href="/cart" className="relative flex items-center gap-2 rounded-lg bg-navy px-6 py-2.5 font-semibold"><ShoppingCart size={18}/>Cart
        {count>0&&<span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-2 text-xs">{count}</span>}</Link>
      <button aria-label="Profile" className="rounded-full bg-white/20 p-2"><User size={18}/></button>
    </div>
  </div></header>;
}
