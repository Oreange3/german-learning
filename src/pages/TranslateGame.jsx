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

function ColoredWords({ words }) {
  return (
    <p className="translate-words" lang="de">
      {words.map((word, wordIndex) => (
        <span key={`${word.text}-${wordIndex}`} className={`tr-word is-${word.status}`}>
          {word.text}
        </span>
      ))}
    </p>
  )
}

function clampIndex(index, length) {
  if (!length) return 0
  return Math.min(Math.max(0, index), length - 1)
}

function answerTone(item, answers) {
  const answer = answers[item.id]
  if (!answer?.checked) return ''
  return checkTranslation(answer.typed || '', item.de).exact ? 'is-right' : 'is-wrong'
}

function partsFromDeck(deck) {
  const parts = []
  deck.forEach((item, itemIndex) => {
    const last = parts[parts.length - 1]
    if (!last || last.id !== item.group) {
      const info = translateGroups.find((entry) => entry.id === item.group)
      parts.push({
        id: item.group,
        label: groupLabel(info) || item.group,
        start: itemIndex,
        items: [{ item, index: itemIndex }],
      })
      return
    }
    last.items.push({ item, index: itemIndex })
  })
  return parts
}

function retryAnswers(answers, ids) {
  const next = { ...answers }
  for (const id of ids) {
    const prev = next[id]
    if (!prev) continue
    next[id] = { typed: prev.typed || '', checked: false }
  }
  return next
}

function groupLabel(item) {
  if (!item) return ''
  return item.bank === 2 ? `B2 · ${item.name}` : item.name
}

function downloadText(filename, text) {
  const blob = new Blob([`\uFEFF${text}`], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function exportStamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
}

function translateExportText(answers, place = {}) {
  const blocks = []
  let answered = 0
  let correct = 0

  for (const pronoun of translatePronouns) {
    for (const item of sentencesForPronoun(pronoun.id)) {
      const answer = answers[item.id]
      if (!answer?.checked) continue
      answered += 1
      const result = checkTranslation(answer.typed || '', item.de)
      if (result.exact) correct += 1
      const group = translateGroups.find((entry) => entry.id === item.group)
      blocks.push(
        [
          `${answered}. ${pronoun.label} · ${item.en}`,
          `   You: ${answer.typed || ''}`,
          `   Right: ${item.de.join(' / ')}`,
          `   Result: ${result.exact ? 'correct' : 'mistake'}`,
          `   Group: ${groupLabel(group) || item.group}`,
        ].join('\n'),
      )
    }
  }

  return {
    answered,
    text: [
      'Translate answers',
      `Exported: ${new Date().toLocaleString()}`,
      `Course: ${place.course || 'Translate'}`,
      `Question: ${place.question || ''}`,
      `Answered: ${answered}`,
      `Correct: ${correct}`,
      `Mistakes: ${answered - correct}`,
      '',
      blocks.join('\n\n'),
      '',
    ].join('\n'),
  }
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
  const [mapOpen, setMapOpen] = useState(false)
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
  const answeredCount = useMemo(
    () => Object.values(progress.answers).filter((answer) => answer?.checked).length,
    [progress.answers],
  )
  const parts = useMemo(() => partsFromDeck(deck), [deck])
  const currentPart = parts.find((part) => part.id === sentence?.group) || null
  const partNumber = currentPart ? parts.findIndex((part) => part.id === currentPart.id) + 1 : 0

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

  function showIndex(nextIndex) {
    const clamped = clampIndex(nextIndex, deck.length)
    const nextSentence = deck[clamped]
    setDraft(nextSentence ? progress.answers[nextSentence.id]?.typed || '' : '')
    update({ ...progress, index: clamped, flat: true })
  }

  function go(delta) {
    showIndex(index + delta)
  }

  function jumpTo(nextIndex) {
    showIndex(nextIndex)
    setMapOpen(false)
  }

  function retrySentence() {
    if (!sentence) return
    update({
      ...progress,
      answers: retryAnswers(progress.answers, [sentence.id]),
    })
  }

  function retryPart(part) {
    if (!part?.items.length) return
    const nextAnswers = retryAnswers(
      progress.answers,
      part.items.map((entry) => entry.item.id),
    )
    const startSentence = deck[part.start]
    setDraft(startSentence ? nextAnswers[startSentence.id]?.typed || '' : '')
    update({
      ...progress,
      answers: nextAnswers,
      index: part.start,
      flat: true,
    })
    setMapOpen(false)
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

  function exportAnswers() {
    const exported = translateExportText(progress.answers, {
      course: `Translate · ${pronounInfo?.label || pronoun}`,
      question: sentence ? `${index + 1} of ${deck.length} · ${sentence.en}` : `0 of ${deck.length}`,
    })
    if (!exported.answered) return
    downloadText(`translate-answers-${exportStamp()}.txt`, exported.text)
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
        {partNumber ? ` · Part ${partNumber} of ${parts.length}` : ''}
      </p>

      <p className="translate-map-toggle">
        <button
          type="button"
          className="btn"
          aria-expanded={mapOpen}
          aria-controls="translate-number-map"
          onClick={() => setMapOpen((open) => !open)}
        >
          {mapOpen ? 'Hide numbers' : 'Numbers'}
        </button>
        {currentPart ? (
          <button type="button" className="btn" onClick={() => retryPart(currentPart)}>
            Try this part again
          </button>
        ) : null}
      </p>

      {mapOpen ? (
        <div className="translate-map" id="translate-number-map">
          <p className="hint">
            Click a number to open that sentence. Green is right. Red is wrong. Unmarked is not answered yet.
          </p>
          {parts.map((part, partIndex) => (
            <section className="translate-map-part" key={part.id}>
              <div className="translate-map-head">
                <p>
                  Part {partIndex + 1} · {part.label}
                </p>
                <button type="button" className="btn" onClick={() => retryPart(part)}>
                  Try this part again
                </button>
              </div>
              <div className="translate-map-grid" role="group" aria-label={`Part ${partIndex + 1} sentences`}>
                {part.items.map(({ item, index: itemIndex }) => {
                  const tone = answerTone(item, progress.answers)
                  const current = itemIndex === index
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`translate-num${tone ? ` ${tone}` : ''}${current ? ' is-current' : ''}`}
                      aria-current={current ? 'true' : undefined}
                      aria-label={`Sentence ${itemIndex + 1}${
                        tone === 'is-right' ? ', right' : tone === 'is-wrong' ? ', wrong' : ', not answered'
                      }`}
                      onClick={() => jumpTo(itemIndex)}
                    >
                      {itemIndex + 1}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      ) : null}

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
              {checked ? (
                <button className="btn" type="button" onClick={retrySentence}>
                  Try again
                </button>
              ) : null}
              <button className="btn" type="button" onClick={() => go(1)} disabled={index >= deck.length - 1}>
                {checked ? 'Next' : 'Skip'}
              </button>
            </div>
          </form>

          <div className="translate-feedback" aria-live="polite">
            {result ? (
              <>
                <p className="translate-label">Your answer</p>
                <ColoredWords words={result.words} />
                <p className="translate-label">Correct</p>
                <ColoredWords words={result.expected} />
                <p className="hint">Green: right place. Yellow: right word, wrong place. Red: wrong on your line, or missing on the correct line.</p>
                {sentence.de.length > 1 ? (
                  <>
                    <p className="translate-label">Also accepted</p>
                    <ol className="translate-variants">
                      {sentence.de
                        .filter((variant) => variant !== result.closest)
                        .map((variant) => (
                          <li key={variant}>
                            <span lang="de">{variant}</span>
                          </li>
                        ))}
                    </ol>
                  </>
                ) : null}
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
        <button type="button" className="btn" onClick={exportAnswers} disabled={!answeredCount}>
          Export
        </button>
        <button type="button" className="btn" onClick={clearProgress}>
          Clear progress
        </button>
      </p>
    </section>
  )
}
