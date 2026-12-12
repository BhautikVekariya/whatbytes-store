import "./globals.css";
import {Suspense} from "react";
import {Inter} from "next/font/google";
import {CartProvider} from "@/components/Cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const inter=Inter({subsets:["latin"]});
export const metadata={title:"Product Store"};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body className={`${inter.className} flex min-h-screen flex-col bg-slate-50 text-slate-900`}><CartProvider>
    <Suspense><Header/></Suspense><main className="flex-1">{children}</main><Footer/>
  </CartProvider></body></html>;
}
