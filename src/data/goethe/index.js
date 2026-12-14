import { a1Quizzes } from './a1.js'
import { a2Quizzes } from './a2.js'
import { b1Quizzes } from './b1.js'
import { b2Quizzes } from './b2.js'
import { cQuizzes } from './c.js'

export const goetheLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export const officialPracticeUrl = 'https://www.goethe.de/de/spr/prf/ueb.html'

export const goetheQuizzes = [...a1Quizzes, ...a2Quizzes, ...b1Quizzes, ...b2Quizzes, ...cQuizzes]

const ids = new Set()
for (const quiz of goetheQuizzes) {
  if (!quiz.questions.length) throw new Error(`Empty quiz ${quiz.id}`)
  for (const item of quiz.questions) {
    if (ids.has(item.id)) throw new Error(`Duplicate question id ${item.id}`)
    ids.add(item.id)
    if (!item.prompt || !item.skill || !item.teil) throw new Error(`Incomplete question ${item.id}`)
    if (item.kind === 'open') {
      if (!item.model) throw new Error(`Open question ${item.id} has no model`)
    } else if (!item.choices?.includes(item.answer)) {
      throw new Error(`Answer not in choices for ${item.id}`)
    }
  }
}

export function countBySkill(quiz) {
  const counts = []
  for (const item of quiz.questions) {
    const found = counts.find((row) => row.skill === item.skill)
    if (found) found.n += 1
    else counts.push({ skill: item.skill, n: 1 })
  }
  return counts
}
