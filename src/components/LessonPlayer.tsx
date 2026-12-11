"use client";

import { levelHref } from "@/lib/levels";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Lesson } from "@/lib/content";
import { addEvidence, changeMemory } from "@/lib/study-memory";
import { useLearning } from "./LearningProvider";
import { AudioButton } from "@/components/AudioButton";
import { SaveReviewButton } from "./SaveReviewButton";

export function LessonPlayer({ lesson, nextLesson }: { lesson: Lesson; nextLesson?: Lesson }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);
  const learning = useLearning();
  const completed = learning.completedLessons.includes(lesson.slug);
  const [saveFailed, setSaveFailed] = useState(false);
  const [missingAnswers, setMissingAnswers] = useState(false);
  const recorded = useRef(false);
  const quizRef = useRef<HTMLDivElement>(null);

  const correctCount = lesson.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const passedCurrentAttempt = correctCount === lesson.questions.length;

  async function submitQuiz() {
    const firstUnanswered = lesson.questions.findIndex((q) => answers[q.id] === undefined);
    if (firstUnanswered !== -1) {
      setMissingAnswers(true);
      quizRef.current?.querySelectorAll("fieldset")[firstUnanswered]?.querySelector("input")?.focus();
      return;
    }
    setMissingAnswers(false);
    setChecked(true);
    if (!recorded.current) { recorded.current = true; changeMemory(memory=>addEvidence(memory,lesson.slug,"quiz",lesson.questions.length,lesson.questions.length-correctCount)); }
    if (passedCurrentAttempt) {
      setSaveFailed(!(await learning.save([lesson.slug])));
    }
  }

  return (
    <>
      <nav className="lesson-step-nav" aria-label="أقسام الدرس"><a href="#phrases-heading">01 · الجمل</a><a href="#dialogue-heading">02 · الحوار</a><a href="#grammar-heading">03 · القواعد</a><a href="#quiz-heading">04 · الاختبار</a></nav>
      <div className="lesson-intro panel">
        <div className="eyebrow">الموقف الحقيقي</div>
        <p>{lesson.context}</p>
        <p className="quiet">استمع إلى الجمل، اقرأ معناها، ثم أجب عن الأسئلة.</p>
        <div className="lesson-goal"><strong>هدف الدرس:</strong> {lesson.goal}</div>
      </div>

      <section className="lesson-section" aria-labelledby="phrases-heading">
        <div className="section-heading compact-heading">
          <div><span className="eyebrow">01 / استمع واقرأ</span><h2 id="phrases-heading" tabIndex={-1}>جمل ستستخدمها فعلاً</h2></div>
          <span className="section-count">{lesson.phrases.length} جمل</span>
        </div>
        <div className="phrase-list">
          {lesson.phrases.map((phrase, index) => (
            <article className="phrase-card" key={phrase.id}>
              <span className="phrase-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="phrase-content">
                <h3 lang="nl" dir="ltr">{phrase.dutch}</h3>
                <p>{phrase.arabic}</p>
                <small>{phrase.tip}</small>
                <SaveReviewButton ids={[phrase.id]} compact />
              </div>
              <AudioButton id={phrase.id} text={phrase.dutch} />
            </article>
          ))}
        </div>
        <p className="audio-disclaimer">تُشغّل ملفات الدروس الصوتية المعتمدة عند توفرها، وإلا يستخدم الموقع صوتاً هولندياً من جهازك.</p>
        <p className="quiet review-disclaimer">قائمة المراجعة تُحفظ في هذا المتصفح لكل من يستخدمه، ولا تُزامن مع الحساب. <Link className="text-link" href="/review">افتح المراجعة ←</Link></p>
      </section>

      <div className="continue-banner panel"><div><span className="eyebrow">استمع دون قراءة الجملة</span><h2>تدرّب على فهم ما تسمعه</h2><p>اختر معنى كل جملة من هذا الدرس، ثم راجع الإجابة.</p></div><Link className="button button-primary" href={`/learn/${lesson.slug}/listening`}>ابدأ تدريب الاستماع</Link></div>
      <section className="lesson-section" aria-labelledby="dialogue-heading">
        <div className="section-heading compact-heading">
          <div><span className="eyebrow">02 / في سياقها</span><h2 id="dialogue-heading" tabIndex={-1}>محادثة قصيرة</h2></div>
        </div>
        <div className="dialogue panel">
          {lesson.dialogue.map((turn, index) => {
            const phrase = lesson.phrases.find((item) => item.id === turn.phraseId);
            if (!phrase) return null;
            return (
              <div className="dialogue-turn" key={`${turn.phraseId}-${index}`}>
                <span className="speaker" dir="ltr">{turn.speaker}</span>
                <div><strong lang="nl" dir="ltr">{phrase.dutch}</strong><span>{phrase.arabic}</span></div>
                <AudioButton id={phrase.id} text={phrase.dutch} />
              </div>
            );
          })}
        </div>
      </section>

      <div className="continue-banner panel"><div><span className="eyebrow">تذكّر واكتب</span><h2>اكتب جمل الدرس بنفسك</h2><p>اكتب الجملة من معناها العربي، ثم قارن الكلمات وترتيبها بصيغة الدرس.</p></div><Link className="button button-primary" href={`/learn/${lesson.slug}/writing`}>ابدأ تدريب الكتابة</Link></div>
      <section className="lesson-section" aria-labelledby="quiz-heading">
        <div className="grammar-card panel">
          <span className="eyebrow">03 / قاعدة من الدرس</span>
          <h2 id="grammar-heading" tabIndex={-1}>{lesson.grammar.title}</h2>
          <p>{lesson.grammar.explanation}</p>
          <blockquote><p lang="nl" dir="ltr">{lesson.grammar.example}</p><footer>{lesson.grammar.translation}</footer></blockquote>
        </div>
        <div className="section-heading compact-heading">
          <div><span className="eyebrow">04 / طبّق ما تعلمته</span><h2 id="quiz-heading" tabIndex={-1}>اختبار الدرس</h2></div>
          <span className="section-count">{lesson.questions.length} أسئلة</span>
        </div>
        <p className="quiz-answer-count">أجبت عن {Object.keys(answers).length} من {lesson.questions.length} أسئلة</p>
        {missingAnswers && <p id="quiz-missing-answers" role="alert">اختر إجابة لكل سؤال أولاً.</p>}
        <div className="quiz-list" ref={quizRef}>
          {lesson.questions.map((question, questionIndex) => (
            <fieldset className="quiz-question panel" key={question.id}
              aria-describedby={missingAnswers && answers[question.id] === undefined ? "quiz-missing-answers" : undefined}>
              <legend><span className="question-number">{String(questionIndex + 1).padStart(2, "0")}</span> {question.prompt}</legend>
              <div className="option-list">
                {question.options.map((option, index) => {
                  const isSelected = answers[question.id] === index;
                  const statusClass = checked && isSelected
                    ? index === question.correctIndex ? " is-correct" : " is-wrong"
                    : "";
                  return (
                    <label className={`option${isSelected ? " is-selected" : ""}${statusClass}`} key={option}>
                      <input
                        type="radio"
                        name={question.id}
                        value={index}
                        checked={isSelected}
                        onChange={() => {
                          setAnswers((current) => ({ ...current, [question.id]: index }));
                          setChecked(false);
                          setMissingAnswers(false);
                        }}
                      />
                      <span lang={/^[A-Za-z]/.test(option) ? "nl" : undefined} dir={/^[A-Za-z]/.test(option) ? "ltr" : undefined}>{option}</span>
                    </label>
                  );
                })}
              </div>
              {checked && answers[question.id] !== question.correctIndex && <p className="quiz-explanation">{question.explanation}</p>}
            </fieldset>
          ))}
        </div>
        <div className="quiz-footer">
          <button type="button" className="button button-primary" onClick={submitQuiz} disabled={learning.saving}>تحقّق من الإجابات <span aria-hidden="true">←</span></button>
          {checked && <p className={passedCurrentAttempt ? "success-message" : "retry-message"} role="status">
            {passedCurrentAttempt ? "أجبت عن جميع الأسئلة بشكل صحيح. اكتمل الدرس." : `أجبت عن ${correctCount} من ${lesson.questions.length} بشكل صحيح. راجع التوضيحات ثم حاول ثانية.`}
          </p>}
        </div>
        {saveFailed && <div className="panel save-notice" role="alert"><p>{learning.error || "لم يُحفظ التقدّم بعد."}</p><button className="button button-secondary" disabled={learning.saving || learning.loading || !learning.ready} onClick={async () => {
          setSaveFailed(!(await learning.save([lesson.slug])));
        }}>أعد حفظ التقدّم</button> {!learning.ready && <button className="button button-secondary" onClick={() => void learning.refresh()}>أعد تحميل الحساب</button>} <Link href="/account">حسابي</Link></div>}
        {completed && nextLesson && <Link className="next-lesson" href={`/learn/${nextLesson.slug}`}>
          <span>الدرس التالي <strong>{nextLesson.title}</strong></span><span aria-hidden="true">←</span>
        </Link>}
        {completed && !nextLesson && <Link className="next-lesson" href={levelHref("/progress", lesson.level)}>شاهد تقدمك وراجع الدروس المتبقية <span aria-hidden="true">←</span></Link>}
      </section>
    </>
  );
}
