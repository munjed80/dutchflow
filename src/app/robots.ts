import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{
 const origin=process.env.NEXT_PUBLIC_SITE_URL;
 let sitemap:string|undefined;
 try{if(origin&&new URL(origin).protocol==="https:")sitemap=new URL("/sitemap.xml",origin).href;}catch{}
 return {rules:{userAgent:"*",allow:"/",disallow:["/api/","/account","/study","/progress","/knm/progress"]},...(sitemap?{sitemap}:{})};
}
