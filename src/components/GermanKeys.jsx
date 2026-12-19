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

export default function GermanKeys({ onInsert, disabled }) {
  return (
    <div className="german-keys" role="group" aria-label="German letters">
      {LETTERS.map((letter) => (
        <button
          key={letter}
          type="button"
          className="btn german-key"
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onInsert(letter)}
        >
          {letter}
        </button>
      ))}
    </div>
  )
}
