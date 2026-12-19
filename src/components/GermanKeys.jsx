import { useEffect, useRef } from 'react'

const LETTERS = ['ä', 'ö', 'ü', 'ß']

const ALT_LETTER = {
  Digit1: 0,
  Digit2: 1,
  Digit3: 2,
  Digit4: 3,
  Numpad1: 0,
  Numpad2: 1,
  Numpad3: 2,
  Numpad4: 3,
}

export function insertGermanLetter(element, value, letter) {
  const start = element && typeof element.selectionStart === 'number' ? element.selectionStart : value.length
  const end = element && typeof element.selectionEnd === 'number' ? element.selectionEnd : start
  return {
    next: `${value.slice(0, start)}${letter}${value.slice(end)}`,
    caret: start + letter.length,
  }
}

export function focusCaret(element, caret) {
  if (!element) return
  element.focus()
  if (typeof element.setSelectionRange === 'function') {
    element.setSelectionRange(caret, caret)
  }
}

export default function GermanKeys({ onInsert, disabled, fieldRef }) {
  const insertRef = useRef(onInsert)

  useEffect(() => {
    insertRef.current = onInsert
  }, [onInsert])

  useEffect(() => {
    function onKey(event) {
      if (disabled || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const index = ALT_LETTER[event.code]
      if (index === undefined) return
      const field = fieldRef?.current
      if (!field || document.activeElement !== field) return
      event.preventDefault()
      insertRef.current(LETTERS[index])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [disabled, fieldRef])

  return (
    <div className="german-keys" role="group" aria-label="German letters">
      {LETTERS.map((letter, index) => (
        <button
          key={letter}
          type="button"
          className="btn german-key"
          disabled={disabled}
          aria-keyshortcuts={`Alt+${index + 1}`}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onInsert(letter)}
        >
          <span className="choice-num">Alt+{index + 1}</span>
          {letter}
        </button>
      ))}
    </div>
  )
}
