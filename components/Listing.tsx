"use client";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {brands,categories,products,Product} from "@/lib/products";
import {useCart} from "./Cart";
import Stars from "./Stars";
const Add=({id,className=""}:{id:string;className?:string})=>{const {add}=useCart();return <button onClick={()=>add(id)} className={`rounded-md bg-btn py-2 text-sm font-semibold text-white hover:bg-navy ${className}`}>Add to Cart</button>};
function Card({p}:{p:Product}){
  const big=p.id==="8";
  return <article className={`rounded-lg bg-white p-3 shadow-sm ${big?"gap-4 sm:col-span-2 sm:flex":"flex flex-col"}`}>
    <Link href={`/product/${p.id}`} className={big?"block sm:w-1/2":"block"}><img src={p.image} alt={p.title} className={`w-full object-contain ${big?"h-52":"h-28"}`}/></Link>
    <div className="flex flex-1 flex-col">
      <Link href={`/product/${p.id}`} className={`font-semibold ${big?"text-2xl":"mt-2"}`}>{p.title}</Link>
      <p className={`font-bold ${big?"text-xl":""}`}>${p.price}</p>
      {big&&<><Stars value={p.rating}/><p className="my-2 text-sm">{p.description}</p><p className="text-sm">Category<br/>{p.category}</p></>}
      <Add id={p.id} className="mt-auto w-full"/>
    </div>
  </article>;
}
export default function Listing(){
  const router=useRouter(),params=useSearchParams();
  const category=params.get("category")??"all",brand=params.get("brand")??"all",q=(params.get("q")??"").toLowerCase();
  const [min,max]=(params.get("price")??"0-1000").split("-").map(Number);
  const update=(k:string,v:string)=>{const s=new URLSearchParams(params.toString());v==="all"?s.delete(k):s.set(k,v);router.replace(`/?${s}`,{scroll:false})};
  const list=products.filter(p=>(category==="all"||p.category.toLowerCase()===category)&&(brand==="all"||p.brand.toLowerCase()===brand)&&p.price>=min&&p.price<=max&&p.title.toLowerCase().includes(q));
  const radios=(name:string,key:string,opts:string[],value:string,accent:string)=>opts.map(o=><label key={o} className="mt-2 flex items-center gap-2 text-sm"><input type="radio" name={name} checked={value===o.toLowerCase()} onChange={()=>update(key,o.toLowerCase())} className={accent}/>{o}</label>);
  return <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row">
    <aside className="space-y-4 md:w-48 md:shrink-0">
      <div className="rounded-lg bg-brand p-3 text-white">
        <h2 className="text-lg font-bold">Filters</h2><h3 className="mt-2 font-semibold">Category</h3>
        {radios("c1","category",categories,category,"accent-white")}
        <h3 className="mt-4 font-semibold">Price</h3>
        <input type="range" aria-label="Maximum price" min={0} max={1000} value={max} onChange={e=>update("price",`0-${e.target.value}`)} className="w-full accent-white"/>
        <div className="flex justify-between text-sm"><span>0</span><span>{max}</span></div>
      </div>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <h3 className="font-bold">Category</h3>{radios("c2","category",categories,category,"accent-btn")}
        <h3 className="mt-4 font-semibold">Price</h3>
        <input type="number" aria-label="Maximum price" min={0} max={1000} value={max} onChange={e=>update("price",`0-${e.target.value||0}`)} className="mt-2 w-full rounded border px-2 py-1 text-sm"/>
        <h3 className="mt-4 font-semibold">Brand</h3>{radios("b","brand",brands,brand,"accent-btn")}
      </div>
    </aside>
    <section className="flex-1"><h1 className="mb-3 text-2xl font-bold text-navy">Product Listing</h1>
      {list.length?<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map(p=><Card key={p.id} p={p}/>)}</div>:<p>No products found. Try a different search or filter.</p>}
    </section>
  </div>;
}
