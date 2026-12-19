const PROGRESS_KEY = 'goc_translate_progress'

export function emptyTranslateProgress() {
  return {
    pronoun: 'ich',
    group: 'g1',
    index: 0,
    answers: {},
  }
}

export function readTranslateProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY))
    if (!saved || typeof saved !== 'object') return emptyTranslateProgress()
    return {
      pronoun: typeof saved.pronoun === 'string' ? saved.pronoun : 'ich',
      group: typeof saved.group === 'string' ? saved.group : 'g1',
      index: Number.isInteger(saved.index) && saved.index >= 0 ? saved.index : 0,
      answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {},
    }
  } catch {
    return emptyTranslateProgress()
  }
}

export function writeTranslateProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

export function clearTranslateProgress() {
  localStorage.removeItem(PROGRESS_KEY)
}
