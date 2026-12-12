import {Star} from "lucide-react";
export default function Stars({value}:{value:number}){
  return <div className="flex text-brand" aria-label={`${value} out of 5`}>{[0,1,2,3,4].map(i=><Star key={i} size={16} fill="currentColor" className={i+1>value?"opacity-50":""}/>)}</div>;
}
