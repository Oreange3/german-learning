export function choice(id, skill, teil, prompt, choices, answer, extra = {}) {
  return { id, skill, teil, kind: 'choice', prompt, choices, answer, ...extra }
}

export function tf(id, skill, teil, prompt, answer, extra = {}) {
  return choice(id, skill, teil, prompt, ['Richtig', 'Falsch'], answer, extra)
}

export function open(id, skill, teil, prompt, model, extra = {}) {
  return { id, skill, teil, kind: 'open', prompt, model, ...extra }
}
