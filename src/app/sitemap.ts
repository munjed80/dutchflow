import type {MetadataRoute} from "next";
import {lessons} from "@/lib/content";
import b1 from "@/data/b1-foundation.json";
export default function sitemap():MetadataRoute.Sitemap{
 let origin:URL;
 try{origin=new URL(process.env.NEXT_PUBLIC_SITE_URL??"");if(origin.protocol!=="https:")return [];}catch{return [];}
 const paths=["/","/learn","/a2","/b1","/b1/exams/1","/b1/exams/2","/b1/skills/listening","/b1/skills/writing","/b1/skills/speaking","/knm","/reading","/grammar","/vocabulary","/pronunciation","/scenarios","/speaking","/exams","/placement","/placement/a2","/install",...lessons.map(l=>"/learn/"+l.slug),...b1.map(u=>"/b1/"+u.id)];
 return [...new Set(paths)].map(path=>({url:new URL(path,origin).href}));
}
