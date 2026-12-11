"use client";
import { useEffect, useState } from "react";
import { emptyMemory, parseMemory, STUDY_MEMORY_KEY } from "./study-memory";
export function useStudyMemory() {
  const [memory,setMemory]=useState(emptyMemory);
  const [ready,setReady]=useState(false);
  const [error,setError]=useState(false);
  const [now,setNow]=useState(0);
  useEffect(()=>{
    const refresh=()=>{try{setMemory(parseMemory(localStorage.getItem(STUDY_MEMORY_KEY)));setError(false);}catch{setError(true);}setReady(true);setNow(Date.now());};
    refresh();
    window.addEventListener("storage",refresh);
    window.addEventListener("focus",refresh);
    window.addEventListener("dutchflow-study-memory",refresh);
    const timer=window.setInterval(()=>setNow(Date.now()),60000);
    return ()=>{window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);window.removeEventListener("dutchflow-study-memory",refresh);window.clearInterval(timer);};
  },[]);
  return {memory,ready,error,now};
}
