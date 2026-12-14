export const B1_KEY="dutchflow-b1-progress-v1";
export type B1Progress={completed:string[];listening:Record<string,boolean>;production:Record<string,number>};
export function emptyB1():B1Progress{return {completed:[],listening:{},production:{}};}
export function readB1(raw:string|null):B1Progress{
 if(raw===null)return emptyB1();
 const x=JSON.parse(raw);
 if(!x||x.version!==1||!Array.isArray(x.completed)||x.completed.length>60||!x.completed.every((v:unknown)=>typeof v==="string"&&/^b1-[a-z-]+$/.test(v)))throw Error("Invalid B1 record");
 for(const [key,limit] of [["listening",9],["production",6]] as const){const obj=x[key];if(!obj||typeof obj!=="object"||Array.isArray(obj)||Object.keys(obj).length>limit)throw Error("Invalid B1 skill record");for(const [id,value] of Object.entries(obj)){if(key==="listening"?(!/^b1-listen-[1-9]$/.test(id)||typeof value!=="boolean"):(!/^b1-production-[1-6]$/.test(id)||typeof value!=="number"||!Number.isInteger(value)||value<0||value>4))throw Error("Invalid B1 skill evidence");}}
 return {completed:[...new Set<string>(x.completed)],listening:x.listening,production:x.production};
}
export function updateB1(change:(p:B1Progress)=>B1Progress):boolean{try{const next=JSON.stringify({version:1,...change(readB1(localStorage.getItem(B1_KEY)))});readB1(next);localStorage.setItem(B1_KEY,next);window.dispatchEvent(new Event("dutchflow-b1"));return true;}catch{return false;}}
