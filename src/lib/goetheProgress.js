const PROGRESS_KEY = 'goc_goethe_progress'

export function readGoetheProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY))
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    return saved
  } catch {
    return {}
  }
}

export function writeGoetheQuiz(quiz, answers, place = {}) {
  const all = readGoetheProgress()
  const total = place.total || quiz.questions?.length || answers.length
  all[quiz.id] = {
    id: quiz.id,
    title: quiz.title,
    level: quiz.level,
    audience: quiz.audience,
    paper: quiz.paper,
    answers,
    at: place.at || answers.length,
    total,
    prompt: place.prompt || '',
    done: Boolean(place.done),
  }
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
}

export function clearGoetheQuiz(quizId) {
  const all = readGoetheProgress()
  delete all[quizId]
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
}

export function goetheExportQuizzes(progress = readGoetheProgress()) {
  return Object.values(progress).filter((quiz) => Array.isArray(quiz?.answers) && quiz.answers.length)
}
