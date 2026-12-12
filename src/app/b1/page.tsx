import Link from "next/link";
import units from "@/data/b1-foundation.json";
export const metadata={title:"B1 — وحدات تأسيسية"};
export default function B1Page(){return <div className="shell inner-page"><div className="page-heading"><span className="eyebrow">B1 · إصدار تأسيسي</span><h1>خطوتك نحو B1</h1><p>أربع وحدات تمهيدية في التعبير عن الرأي والسرد والعمل والمراسلات. هذا ليس منهج B1 كاملاً.</p></div><div className="lesson-grid">{units.map(u=><Link className="lesson-tile" key={u.id} href={`/b1/${u.id}`}><span className="level-badge">B1</span><h3>{u.title}</h3><p>{u.task}</p><span className="tile-footer">افتح الوحدة ←</span></Link>)}</div><p><Link href="/a2">راجع مسار A2 ←</Link></p></div>;}
