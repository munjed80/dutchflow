import type { PlacementAnswers, PlacementBank, PlacementResult, PublicPlacement } from "./placement-types";

export function publicPlacement(bank: PlacementBank): PublicPlacement {
  return {
    revision: bank.revision,
    skills: bank.skills.map(({ id, title }) => ({ id, title })),
    // Explicit allowlist: adding a key to authored content must not expose it before grading.
    questions: bank.questions.map(({ id, skill, prompt, passage, options, optionLanguage }) => ({
      id, skill, prompt, ...(passage ? { passage } : {}), options: [...options], optionLanguage,
    })),
  };
}

export function validAnswers(value: unknown, bank: Pick<PublicPlacement, "questions">, partial = false): value is PlacementAnswers {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const answers = value as Record<string, unknown>;
  const keys = Object.keys(answers);
  if ((!partial && keys.length !== bank.questions.length) || keys.length > bank.questions.length) return false;
  return keys.every((key) => {
    const question = bank.questions.find((question) => question.id === key);
    const answer = answers[key];
    return question && (answer === null || (typeof answer === "number" && Number.isInteger(answer) && answer >= 0 && answer < question.options.length));
  });
}

export function gradePlacement(bank: PlacementBank, answers: PlacementAnswers): PlacementResult {
  if (!validAnswers(answers, bank)) throw new Error("Incomplete or invalid answers");
  const correct = bank.questions.filter((question) => answers[question.id] === question.correctIndex).length;
  const ratio = correct / bank.questions.length;
  const missed = new Map<string, number>();
  for (const question of bank.questions) {
    if (answers[question.id] !== question.correctIndex) missed.set(question.lessonSlug, (missed.get(question.lessonSlug) || 0) + 1);
  }
  const skills = bank.skills.map((skill) => {
    const questions = bank.questions.filter((question) => question.skill === skill.id);
    return { ...skill, correct: questions.filter((question) => answers[question.id] === question.correctIndex).length, total: questions.length };
  });
  const balanced = skills.every((skill) => skill.total > 0 && skill.correct / skill.total >= 0.6);
  const a2 = bank.revision.startsWith("start-a2-");
  const readyForFollowUp = !a2 && ratio >= 0.8 && balanced;
  const guidance: PlacementResult["guidance"] = a2 ? (
    ratio >= 0.8 && balanced ? {
      title: "نتيجة قوية في عيّنة A2",
      description: "أظهرت فهماً جيداً للمفردات والقواعد والقراءة في هذه العيّنة. جرّب تدريبات A2 المتقدمة وقيّم الاستماع والكتابة والمحادثة بشكل منفصل قبل التفكير في B1.",
      nextLevel: "A2",
    } : ratio >= 0.5 ? {
      title: "ابدأ مسار A2 مع مراجعة نقاط الضعف",
      description: "لديك أساس مناسب لمتابعة بعض موضوعات A2. راجع الأخطاء وابدأ بالدروس المقترحة دون اعتبار النتيجة إثباتاً لإتقان المستوى.",
      nextLevel: "A2",
    } : {
      title: "عزّز أساسيات A1 قبل التوسع في A2",
      description: "وجدت هذه العيّنة المتقدمة صعبة. راجع أساسيات A1 ثم أعد تجربة موضوعات A2 تدريجياً.",
      nextLevel: "A1",
    }
  ) : readyForFollowUp ? {
    title: "أساسيات قوية — جرّب تقييم A2",
    description: "أجبت جيداً عن عيّنة A1 في جميع المجالات المقاسة. لا نحتاج إلى اقتراح إعادة المسار كاملاً؛ انتقل إلى أسئلة أصعب لتحديد خطوتك التالية، وراجع فقط ما أخطأت فيه.",
    nextLevel: "A2", followUp: true,
  } : ratio < 0.5 ? {
    title: "ابدأ بأساسيات المسار",
    description: "ابدأ بدروس التعارف والمعلومات الشخصية والأرقام، ثم تابع بالترتيب. يمكنك العودة إلى هذا الاختبار بعد بعض الممارسة.",
    nextLevel: "A1",
  } : {
    title: "راجع ما يحتاج إلى تثبيت",
    description: "راجع الأخطاء والدروس المقترحة أولاً، خصوصاً المجالات التي حصلت فيها على أقل نتيجة، ثم أعد التقييم.",
    nextLevel: "A1",
  };
  return {
    revision: bank.revision, correct, total: bank.questions.length,
    unknown: Object.values(answers).filter((answer) => answer === null).length,
    guidance, skills,
    recommendations: [...missed].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([lessonSlug, count]) => ({ lessonSlug, missed: count })),
    review: bank.questions.map((question) => ({
      questionId: question.id, selectedIndex: answers[question.id], correctIndex: question.correctIndex, explanation: question.explanation,
    })),
  };
}
