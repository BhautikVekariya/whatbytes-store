"use client";
import {useState} from "react";
import {Product} from "@/lib/products";
import {useCart} from "./Cart";
import Stars from "./Stars";
export default function Details({p}:{p:Product}){
  const [n,setN]=useState(1);const {add}=useCart();
  return <div className="mx-auto grid max-w-5xl gap-8 px-6 py-8 md:grid-cols-2">
    <img src={p.image} alt={p.title} className="h-96 w-full rounded-lg bg-white object-contain p-6"/>
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-navy">{p.title}</h1><p className="text-2xl font-bold">${p.price}</p><Stars value={p.rating}/>
      <p>{p.description}</p><p className="text-sm">Category: {p.category}</p>
      <div className="flex items-center gap-3"><button aria-label="Decrease" onClick={()=>setN(Math.max(1,n-1))} className="rounded border px-3 py-1">−</button>{n}<button aria-label="Increase" onClick={()=>setN(n+1)} className="rounded border px-3 py-1">+</button></div>
      <button onClick={()=>add(p.id,n)} className="rounded-md bg-btn px-10 py-3 font-semibold text-white">Add to Cart</button>
      <div className="border-t pt-4"><h2 className="font-bold">Reviews</h2><p className="text-sm">Sample review: good quality and worth the price.</p></div>
    </div>
  </div>;
}
