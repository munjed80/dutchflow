import Link from "next/link";
import {OfflineReaderStatus} from "@/components/OfflineReaderStatus";
import units from "@/data/b1-foundation.json";
export const metadata={title:"مكتبة القراءة دون اتصال"};
export default function OfflineLibrary(){return <div className="shell inner-page"><div className="page-heading"><h1>مكتبة القراءة</h1><p>جميع دروس A1 وA2: الجمل والقواعد وأسئلة المراجعة الذاتية، إضافة إلى نصوص B1 التأسيسية.</p></div><section className="panel placement-card"><a className="button button-primary" href="/offline-reader.html">افتح نسخة القراءة دون اتصال ←</a><OfflineReaderStatus/><p className="quiet">النسخة المستقلة تعمل دون JavaScript بعد تخزينها بنجاح. تتضمن أسئلة ذاتية مع كشف الإجابات، دون صوت أو تسجيل درجات.</p></section>{units.map(u=><section className="panel placement-card" key={u.id}><h2>{u.title}</h2><p lang="nl" dir="ltr">{u.text}</p><p>{u.translation}</p></section>)}<Link href="/install">تعليمات التثبيت</Link></div>;}
