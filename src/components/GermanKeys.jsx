import { useEffect, useRef } from 'react'
import { numberFromKey } from '../lib/numberKey.js'

const LETTERS = ['ä', 'ö', 'ü', 'ß']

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
      if (disabled) return
      const number = numberFromKey(event)
      if (!number || number > LETTERS.length) return
      const field = fieldRef?.current
      if (!field || document.activeElement !== field) return
      event.preventDefault()
      insertRef.current(LETTERS[number - 1])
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
          aria-keyshortcuts={`${index + 1}`}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onInsert(letter)}
        >
          <span className="choice-num">{index + 1}</span>
          {letter}
        </button>
      ))}
    </div>
  )
}
