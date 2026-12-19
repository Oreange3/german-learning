import { useEffect, useMemo, useRef, useState } from 'react'
import GermanKeys, { focusCaret, insertGermanLetter } from '../components/GermanKeys.jsx'
import { isTypingTarget } from '../lib/numberKey.js'
import { sentencesForPronoun, translateGroups, translatePronouns } from '../data/translateBank.js'
import { checkTranslation } from '../lib/translateCheck.js'
import {
  clearTranslateProgress,
  emptyTranslateProgress,
  readTranslateProgress,
  writeTranslateProgress,
} from '../lib/translateProgress.js'

function starsLabel(count) {
  return `${'★'.repeat(count)}${'☆'.repeat(Math.max(0, 10 - count))}`
}

function clampIndex(index, length) {
  if (!length) return 0
  return Math.min(Math.max(0, index), length - 1)
}

function groupLabel(item) {
  if (!item) return ''
  return item.bank === 2 ? `B2 · ${item.name}` : item.name
}

function flatIndex(progress, deck) {
  if (progress.flat) return clampIndex(progress.index, deck.length)
  const groupIndex = Math.max(
    0,
    translateGroups.findIndex((item) => item.id === progress.group),
  )
  const groupStart = deck.findIndex((item) => item.group === translateGroups[groupIndex]?.id)
  const start = groupStart < 0 ? 0 : groupStart
  const groupLength = deck.filter((item) => item.group === translateGroups[groupIndex]?.id).length || 1
  return clampIndex(start + clampIndex(progress.index, groupLength), deck.length)
}

export default function TranslateGame() {
  const [progress, setProgress] = useState(readTranslateProgress)
  const [draft, setDraft] = useState('')
  const answerRef = useRef(null)
  const pronoun = translatePronouns.some((item) => item.id === progress.pronoun) ? progress.pronoun : 'ich'
  const deck = useMemo(() => sentencesForPronoun(pronoun), [pronoun])
  const index = flatIndex(progress, deck)
  const sentence = deck[index] || null
  const saved = sentence ? progress.answers[sentence.id] : null
  const groupInfo = sentence ? translateGroups.find((item) => item.id === sentence.group) : null
  const pronounInfo = translatePronouns.find((item) => item.id === pronoun)
  const checked = Boolean(saved?.checked)
  const result = checked && sentence ? checkTranslation(saved.typed || '', sentence.de) : null
  const correctCount = useMemo(
    () =>
      deck.reduce((count, item) => {
        const answer = progress.answers[item.id]
        if (!answer?.checked) return count
        return checkTranslation(answer.typed || '', item.de).exact ? count + 1 : count
      }, 0),
    [deck, progress.answers],
  )

  useEffect(() => {
    writeTranslateProgress({
      ...progress,
      pronoun,
      group: sentence?.group || 'g1',
      index,
      flat: true,
    })
  }, [progress, pronoun, sentence?.group, index])

  useEffect(() => {
    setDraft(saved?.typed || '')
  }, [sentence?.id, saved?.typed])

  useEffect(() => {
    if (!sentence || checked) return undefined
    const field = answerRef.current
    if (!field) return undefined
    field.focus()
    const end = field.value.length
    field.setSelectionRange(end, end)
    return undefined
  }, [sentence?.id, checked])

  function update(next) {
    setProgress(next)
  }

  function choosePronoun(nextPronoun) {
    update({ ...progress, pronoun: nextPronoun, group: 'g1', index: 0, flat: true })
  }

  function go(delta) {
    update({ ...progress, index: clampIndex(index + delta, deck.length), flat: true })
  }

  function submit(event) {
    event.preventDefault()
    if (!sentence || checked) return
    const typed = draft.trim()
    if (!typed) return
    update({
      ...progress,
      answers: {
        ...progress.answers,
        [sentence.id]: { typed, checked: true },
      },
    })
  }

  function clearProgress() {
    clearTranslateProgress()
    const fresh = emptyTranslateProgress()
    setProgress(fresh)
    setDraft('')
  }

  function insertLetter(letter) {
    if (checked) return
    const { next, caret } = insertGermanLetter(answerRef.current, draft, letter)
    setDraft(next)
    requestAnimationFrame(() => focusCaret(answerRef.current, caret))
  }

  const canCheck = Boolean(sentence) && !checked && Boolean(draft.trim())
  const canAdvance = Boolean(sentence) && index < deck.length - 1

  function onEnter(event) {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (isTypingTarget(event.target) && event.target !== answerRef.current) return
    event.preventDefault()
    if (canCheck) {
      update({
        ...progress,
        answers: {
          ...progress.answers,
          [sentence.id]: { typed: draft.trim(), checked: true },
        },
      })
      return
    }
    if (canAdvance) go(1)
  }

  useEffect(() => {
    window.addEventListener('keydown', onEnter)
    return () => window.removeEventListener('keydown', onEnter)
  })

  const headerLine = sentence
    ? `Translate · Pronoun: ${pronounInfo?.label || pronoun} · Group: ${groupLabel(groupInfo) || sentence.group}`
    : 'Translate'

  return (
    <section className="panel translate-game">
      <header className="translate-head">
        <p className="translate-kicker">Practice bank · saved in this browser</p>
        <h2>Translate</h2>
        <p className="translate-meta">Pronoun: {pronounInfo?.label || pronoun}</p>
        {sentence ? (
          <p className="translate-meta">
            Difficulty: {sentence.stars}* <span className="translate-stars">{starsLabel(sentence.stars)}</span>
          </p>
        ) : null}
        <p className="sr-only">{headerLine}</p>
      </header>

      <div className="translate-pickers">
        <div>
          <p className="translate-label">Pronoun track</p>
          <div className="mode-row" role="group" aria-label="Pronoun track">
            {translatePronouns.map((item) => (
              <button
                key={item.id}
                type="button"
                className={pronoun === item.id ? 'btn btn-gold' : 'btn'}
                aria-pressed={pronoun === item.id}
                onClick={() => choosePronoun(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="translate-progress">
        {sentence ? `${index + 1} / ${deck.length}` : `0 / ${deck.length}`}
        {` · ${correctCount} correct`}
        {sentence ? ` · ${checked ? 'Done' : 'Not answered yet'}` : ''}
      </p>

      {sentence ? (
        <div className="translate-stage">
          <div className="translate-nav">
            <button type="button" className="btn" onClick={() => go(-1)} disabled={index === 0}>
              Back
            </button>
            <button type="button" className="btn" onClick={() => go(1)} disabled={index >= deck.length - 1}>
              Forward
            </button>
          </div>

          <p className="translate-prompt-label">English</p>
          <p className="translate-prompt">{sentence.en}</p>
          <p className="translate-group-name">{groupLabel(groupInfo) || sentence.group}</p>
          {groupInfo && groupInfo.focus !== groupLabel(groupInfo) ? (
            <p className="translate-focus">{groupInfo.focus}</p>
          ) : null}

          <form className="translate-form" onSubmit={submit}>
            <label htmlFor="translate-answer">Your German</label>
            <textarea
              id="translate-answer"
              ref={answerRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={checked}
              rows={3}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              lang="de"
            />
            <GermanKeys onInsert={insertLetter} disabled={checked} fieldRef={answerRef} />
            <div className="translate-actions">
              <button className="btn btn-gold" type="submit" disabled={checked || !draft.trim()}>
                Check
              </button>
              <button className="btn" type="button" onClick={() => go(1)} disabled={index >= deck.length - 1}>
                {checked ? 'Next' : 'Skip'}
              </button>
            </div>
          </form>

          <div className="translate-feedback" aria-live="polite">
            {result ? (
              <>
                <p className="translate-label">Your answer</p>
                <p className="translate-words">
                  {result.words.map((word, wordIndex) => (
                    <span key={`${word.text}-${wordIndex}`} className={`tr-word is-${word.status}`}>
                      {word.text}
                    </span>
                  ))}
                  {result.missing.map((word, wordIndex) => (
                    <span key={`missing-${word}-${wordIndex}`} className="tr-word is-red is-missing">
                      {word}
                    </span>
                  ))}
                </p>
                <p className="hint">Green: right place. Yellow: right word, wrong place. Red: wrong or missing.</p>
                <p className="translate-label">Accepted German</p>
                <ol className="translate-variants">
                  {sentence.de.map((variant, variantIndex) => (
                    <li key={variant}>
                      {variantIndex === 0 ? 'Primary: ' : 'Also: '}
                      <span lang="de">{variant}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <p className="hint">Type the German sentence, then check. Enter checks it. Enter again, or Enter when Check is off, goes to the next sentence.</p>
            )}
          </div>
        </div>
      ) : (
        <p>This track has no sentences.</p>
      )}

      <p className="translate-clear">
        <button type="button" className="btn" onClick={clearProgress}>
          Clear progress
        </button>
      </p>
    </section>
  )
}
