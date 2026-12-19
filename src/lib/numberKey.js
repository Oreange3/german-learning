const CODES = {
  Digit1: 1,
  Digit2: 2,
  Digit3: 3,
  Digit4: 4,
  Digit5: 5,
  Digit6: 6,
  Digit7: 7,
  Digit8: 8,
  Digit9: 9,
  Numpad1: 1,
  Numpad2: 2,
  Numpad3: 3,
  Numpad4: 4,
  Numpad5: 5,
  Numpad6: 6,
  Numpad7: 7,
  Numpad8: 8,
  Numpad9: 9,
}

export function numberFromKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return null
  if (CODES[event.code]) return CODES[event.code]
  if (/^[1-9]$/.test(event.key)) return Number(event.key)
  return null
}

export function isTypingTarget(target) {
  const tag = target?.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || Boolean(target?.isContentEditable)
}
