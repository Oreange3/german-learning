const END_PUNCT = /[.!?…]+$/g

export function normalizeAnswer(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(END_PUNCT, '')
    .trim()
}

export function tokenizeAnswer(value) {
  const normalized = normalizeAnswer(value)
  if (!normalized) return []
  return normalized.split(' ').map((token) => token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')).filter(Boolean)
}

function sameWord(left, right) {
  return left.toLocaleLowerCase('de-DE') === right.toLocaleLowerCase('de-DE')
}

function bagCounts(tokens) {
  const counts = new Map()
  for (const token of tokens) {
    const key = token.toLocaleLowerCase('de-DE')
    counts.set(key, (counts.get(key) || 0) + 1)
  }
  return counts
}

function scoreAgainst(guessTokens, expectedTokens) {
  let positional = 0
  const expectedBag = bagCounts(expectedTokens)
  let overlap = 0
  for (const token of guessTokens) {
    const key = token.toLocaleLowerCase('de-DE')
    const left = expectedBag.get(key) || 0
    if (left > 0) {
      overlap += 1
      expectedBag.set(key, left - 1)
    }
  }
  const limit = Math.min(guessTokens.length, expectedTokens.length)
  for (let i = 0; i < limit; i += 1) {
    if (sameWord(guessTokens[i], expectedTokens[i])) positional += 1
  }
  return positional * 10 + overlap
}

export function closestVariant(guess, variants) {
  const guessTokens = tokenizeAnswer(guess)
  let best = variants[0] || ''
  let bestScore = -1
  for (const variant of variants) {
    const score = scoreAgainst(guessTokens, tokenizeAnswer(variant))
    if (score > bestScore) {
      best = variant
      bestScore = score
    }
  }
  return best
}

export function checkTranslation(guess, variants) {
  const accepted = (variants || []).filter(Boolean)
  const closest = closestVariant(guess, accepted)
  const guessTokens = tokenizeAnswer(guess)
  const expectedTokens = tokenizeAnswer(closest)
  const remaining = bagCounts(expectedTokens)
  const words = guessTokens.map((token, index) => {
    const key = token.toLocaleLowerCase('de-DE')
    const endIndex = expectedTokens.length - guessTokens.length + index
    const startHit = expectedTokens[index] && sameWord(token, expectedTokens[index])
    const endHit = endIndex >= 0 && expectedTokens[endIndex] && sameWord(token, expectedTokens[endIndex])
    if (startHit || endHit) {
      remaining.set(key, Math.max(0, (remaining.get(key) || 0) - 1))
      return { text: token, status: 'green' }
    }
    if ((remaining.get(key) || 0) > 0) {
      remaining.set(key, remaining.get(key) - 1)
      return { text: token, status: 'yellow' }
    }
    return { text: token, status: 'red' }
  })

  const missing = []
  for (const token of expectedTokens) {
    const key = token.toLocaleLowerCase('de-DE')
    const left = remaining.get(key) || 0
    if (left > 0) {
      missing.push(token)
      remaining.set(key, left - 1)
    }
  }

  const guessBag = bagCounts(guessTokens)
  const expectedWords = normalizeAnswer(closest).split(' ').filter(Boolean)
  const expected = expectedTokens.map((token, index) => {
    const guessEndIndex = index + guessTokens.length - expectedTokens.length
    const startHit = guessTokens[index] && sameWord(guessTokens[index], token)
    const endHit =
      guessEndIndex >= 0 && guessTokens[guessEndIndex] && sameWord(guessTokens[guessEndIndex], token)
    const text = expectedWords[index] || token
    if (startHit || endHit) {
      const key = token.toLocaleLowerCase('de-DE')
      guessBag.set(key, Math.max(0, (guessBag.get(key) || 0) - 1))
      return { text, status: 'green' }
    }
    return { text, status: 'red', key: token.toLocaleLowerCase('de-DE') }
  })

  for (const word of expected) {
    if (word.status !== 'red') continue
    const left = guessBag.get(word.key) || 0
    if (left > 0) {
      word.status = 'yellow'
      guessBag.set(word.key, left - 1)
    }
    delete word.key
  }

  const exact = accepted.some((variant) => {
    const expectedTokensForVariant = tokenizeAnswer(variant)
    return (
      expectedTokensForVariant.length === guessTokens.length &&
      expectedTokensForVariant.every((token, index) => sameWord(token, guessTokens[index]))
    )
  })

  return {
    closest,
    accepted,
    words,
    expected,
    missing,
    exact,
  }
}
