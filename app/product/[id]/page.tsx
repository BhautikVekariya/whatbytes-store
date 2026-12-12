import {notFound} from "next/navigation";
import {products} from "@/lib/products";
import Details from "@/components/Details";
export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const p=products.find(x=>x.id===id);
  if(!p)notFound();
  return <Details p={p}/>;
}
