"use client";
import Link from "next/link";
import {Trash2} from "lucide-react";
import {useCart} from "@/components/Cart";
import {products} from "@/lib/products";
export default function CartPage(){
  const {items,set}=useCart();
  const rows=products.filter(p=>items[p.id]);
  const total=rows.reduce((s,p)=>s+p.price*items[p.id],0);
  return <div className="mx-auto max-w-3xl px-6 py-8"><h1 className="mb-4 text-2xl font-bold text-navy">Your cart</h1>
    {!rows.length&&<p>Your cart is empty. <Link href="/" className="text-btn underline">Browse products</Link></p>}
    {rows.map(p=><div key={p.id} className="mb-3 flex items-center gap-4 rounded-lg bg-white p-3 shadow-sm">
      <img src={p.image} alt={p.title} className="h-16 w-16 object-contain"/>
      <div className="flex-1"><p className="font-semibold">{p.title}</p><p>${p.price}</p></div>
      <button aria-label="Decrease" onClick={()=>set(p.id,items[p.id]-1)} className="rounded border px-3">−</button>{items[p.id]}
      <button aria-label="Increase" onClick={()=>set(p.id,items[p.id]+1)} className="rounded border px-3">+</button>
      <button aria-label="Remove" onClick={()=>set(p.id,0)}><Trash2 size={18}/></button>
    </div>)}
    {rows.length>0&&<p className="text-right text-xl font-bold">Total: ${total}</p>}
  </div>;
}
