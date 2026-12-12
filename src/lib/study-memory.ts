import type { PlacementResult } from "./placement-types";
export const STUDY_MEMORY_KEY = "dutchflow-study-memory-v1";
export type Stage = "A1" | "A2";
export type Skill = "quiz" | "listening" | "writing" | "exam";
export type Evidence = { lesson: string; skill: Skill; attempts: number; needsPractice: number; recent?: { attempts: number; needsPractice: number }[] };
export type Diagnostic = { stage: Stage; correct: number; total: number; nextLevel: Stage; followUp: boolean; skills: { title: string; correct: number; total: number }[]; lessons: string[] };
export type Schedule = { streak: number; due: number };
export type StudyMemory = { diagnostic?: Diagnostic; evidence: Evidence[]; schedule: Record<string, Schedule> };
export function emptyMemory(): StudyMemory { return { evidence: [], schedule: {} }; }
const count = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
const label = (v: unknown): v is string => typeof v === "string" && v.length > 0 && v.length <= 200;
const level = (v: unknown): v is Stage => v === "A1" || v === "A2";
export function parseMemory(raw: string | null): StudyMemory {
  if (raw === null) return emptyMemory();
  if (raw.length > 500000) throw Error("Study memory too large");
  const x = JSON.parse(raw);
  if (!x || x.version !== 1 || !Array.isArray(x.evidence) || x.evidence.length > 500 || !x.schedule || typeof x.schedule !== "object" || Array.isArray(x.schedule) || Object.keys(x.schedule).length > 1000) throw Error("Invalid study memory");
  const evidence = x.evidence as Evidence[];
  if (!evidence.every(e => e && label(e.lesson) && ["quiz","listening","writing","exam"].includes(e.skill) && count(e.attempts) && count(e.needsPractice) && e.needsPractice <= e.attempts && (e.recent === undefined || (Array.isArray(e.recent) && e.recent.length <= 12 && e.recent.length <= e.attempts && e.recent.every(v => v && count(v.attempts) && v.attempts > 0 && count(v.needsPractice) && v.needsPractice <= v.attempts))))) throw Error("Invalid evidence");
  const entries = Object.entries(x.schedule);
  if (!entries.every(([id,v]) => label(id) && v && typeof v === "object" && "streak" in v && count(v.streak) && v.streak <= 6 && "due" in v && count(v.due))) throw Error("Invalid schedule");
  const d = x.diagnostic as Diagnostic | undefined;
  if (d !== undefined && (!d || !level(d.stage) || !level(d.nextLevel) || typeof d.followUp !== "boolean" || !count(d.correct) || !count(d.total) || d.total === 0 || d.correct > d.total || !Array.isArray(d.skills) || d.skills.length > 10 || !d.skills.every(s => s && label(s.title) && count(s.correct) && count(s.total) && s.correct <= s.total && s.total > 0) || !Array.isArray(d.lessons) || d.lessons.length > 3 || !d.lessons.every(label))) throw Error("Invalid diagnostic");
  return { diagnostic: d, evidence, schedule: Object.fromEntries(entries) as Record<string, Schedule> };
}
export function diagnosticFromResult(stage: Stage, result: PlacementResult): Diagnostic {
  return { stage, correct: result.correct, total: result.total, nextLevel: result.guidance.nextLevel ?? stage, followUp: !!result.guidance.followUp, skills: result.skills.map(({title,correct,total}) => ({title,correct,total})), lessons: result.recommendations.map(r => r.lessonSlug) };
}
export function addEvidence(memory: StudyMemory, lesson: string, skill: Skill, attempts: number, needsPractice: number): StudyMemory {
  if (!label(lesson) || !count(attempts) || !count(needsPractice) || needsPractice > attempts || attempts === 0) return memory;
  const previous = memory.evidence.find(e => e.lesson === lesson && e.skill === skill);
  const recent = [...(previous?.recent ?? []), { attempts, needsPractice }].slice(-12);
  const updated = { lesson, skill, recent, attempts: Math.min(1000000, (previous?.attempts ?? 0) + attempts), needsPractice: Math.min(1000000, (previous?.needsPractice ?? 0) + needsPractice) };
  return {...memory, evidence: [...memory.evidence.filter(e => e.lesson !== lesson || e.skill !== skill), updated].slice(-500)};
}
const DAY = 86400000;
export function ratePhrase(memory: StudyMemory, id: string, remembered: boolean, now: number): StudyMemory {
  const prior = Object.hasOwn(memory.schedule,id) ? memory.schedule[id] : undefined;
  // Early successful practice does not accelerate the schedule.
  if (remembered && prior && prior.due > now) return memory;
  const streak = remembered ? Math.min(6,(prior?.streak ?? 0)+1) : 0;
  const interval = remembered ? [0,1,3,7,14,30,60][streak]*DAY : 10*60000;
  const entries = Object.entries(memory.schedule).filter(([key]) => key !== id);
  return {...memory, schedule: Object.fromEntries([...entries,[id,{streak,due:now+interval}]].slice(-1000))};
}
export function dueIds(ids: string[], memory: StudyMemory, now: number): string[] {
  return ids.filter(id => !Object.hasOwn(memory.schedule,id) || memory.schedule[id].due <= now).sort((a,b)=>(memory.schedule[a]?.due ?? 0)-(memory.schedule[b]?.due ?? 0));
}
export function changeMemory(change: (memory: StudyMemory)=>StudyMemory): boolean {
  try {
    const next = change(parseMemory(localStorage.getItem(STUDY_MEMORY_KEY)));
    const raw = JSON.stringify({version:1,...next});
    parseMemory(raw);
    localStorage.setItem(STUDY_MEMORY_KEY,raw);
    window.dispatchEvent(new Event("dutchflow-study-memory"));
    return true;
  } catch { return false; }
}
