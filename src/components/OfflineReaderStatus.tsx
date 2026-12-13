"use client";
import {useEffect,useState} from "react";
export function OfflineReaderStatus(){
 const [status,setStatus]=useState<"checking"|"ready"|"unavailable">("checking");
 useEffect(()=>{
  let active=true;
  async function check(){try{const registration=await navigator.serviceWorker.getRegistration("/");const cached=await caches.match("/offline-reader.html",{cacheName:"dutchflow-offline-v3"});if(active)setStatus(registration?.active&&cached?"ready":"unavailable");}catch{if(active)setStatus("unavailable");}}
  if(!("serviceWorker" in navigator)||!("caches" in window)){setStatus("unavailable");return;}
  void check();navigator.serviceWorker.addEventListener("controllerchange",check);window.addEventListener("focus",check);
  const timer=window.setInterval(check,2000);
  return()=>{active=false;window.clearInterval(timer);navigator.serviceWorker.removeEventListener("controllerchange",check);window.removeEventListener("focus",check);};
 },[]);
 return <p role="status">{status==="ready"?"نسخة القراءة محفوظة على هذا الجهاز.":status==="checking"?"جارٍ التحقق من نسخة القراءة…":"نسخة القراءة غير مؤكدة بعد. افتح الموقع عبر اتصال آمن، وأبقِ الصفحة مفتوحة حتى يكتمل الحفظ."}</p>;
}
