"use client";
import {useEffect,useState} from "react";
type Theme="system"|"light"|"dark";
export function ThemeControl(){
 const [theme,setTheme]=useState<Theme>("system");
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("dutchflow-theme");if(saved==="light"||saved==="dark")setTheme(saved);}catch{}setReady(true);},[]);
 useEffect(()=>{if(!ready)return;const media=window.matchMedia("(prefers-color-scheme: dark)");const apply=()=>{document.documentElement.dataset.theme=theme==="system"?(media.matches?"dark":"light"):theme;};apply();media.addEventListener("change",apply);try{localStorage.setItem("dutchflow-theme",theme);}catch{}return ()=>media.removeEventListener("change",apply);},[theme,ready]);
 return <label className="theme-control">المظهر <select aria-label="مظهر الموقع" value={theme} onChange={e=>setTheme(e.target.value as Theme)}><option value="system">حسب الجهاز</option><option value="light">فاتح</option><option value="dark">داكن</option></select></label>;
}
