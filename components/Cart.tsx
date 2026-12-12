"use client";
import {createContext,useContext,useEffect,useState} from "react";
type Items=Record<string,number>;
const Ctx=createContext<{items:Items;add:(id:string,n?:number)=>void;set:(id:string,n:number)=>void}|null>(null);
export const useCart=()=>useContext(Ctx)!;
export function CartProvider({children}:{children:React.ReactNode}){
  const [items,setItems]=useState<Items>({});
  const [ready,setReady]=useState(false);
  useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("cart")||"{}"))}catch{}setReady(true)},[]);
  useEffect(()=>{if(ready)localStorage.setItem("cart",JSON.stringify(items))},[items,ready]);
  const set=(id:string,n:number)=>setItems(c=>{const x={...c,[id]:n};if(n<1)delete x[id];return x});
  const add=(id:string,n=1)=>setItems(c=>({...c,[id]:(c[id]||0)+n}));
  return <Ctx.Provider value={{items,add,set}}>{children}</Ctx.Provider>;
}
