import { useEffect, useMemo, useState } from 'react'
import { sentencesFor, translateGroups, translatePronouns } from '../data/translateBank.js'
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

export default function TranslateGame() {
  const [progress, setProgress] = useState(readTranslateProgress)
  const [draft, setDraft] = useState('')
  const pronoun = translatePronouns.some((item) => item.id === progress.pronoun) ? progress.pronoun : 'ich'
  const group = translateGroups.some((item) => item.id === progress.group) ? progress.group : 'g1'
  const deck = useMemo(() => sentencesFor(pronoun, group), [pronoun, group])
  const index = clampIndex(progress.index, deck.length)
  const sentence = deck[index] || null
  const saved = sentence ? progress.answers[sentence.id] : null
  const groupInfo = translateGroups.find((item) => item.id === group)
  const pronounInfo = translatePronouns.find((item) => item.id === pronoun)
  const doneCount = deck.filter((item) => progress.answers[item.id]?.checked).length
  const checked = Boolean(saved?.checked)
  const result = checked && sentence ? checkTranslation(saved.typed || '', sentence.de) : null

  useEffect(() => {
    writeTranslateProgress({ ...progress, pronoun, group, index })
  }, [progress, pronoun, group, index])

  useEffect(() => {
    setDraft(saved?.typed || '')
  }, [sentence?.id, saved?.typed])

  function update(next) {
    setProgress(next)
  }

  function choosePronoun(nextPronoun) {
    update({ ...progress, pronoun: nextPronoun, group: 'g1', index: 0 })
  }

  function chooseGroup(nextGroup) {
    update({ ...progress, group: nextGroup, index: 0 })
  }

  function cycleGroup(delta) {
    const current = translateGroups.findIndex((item) => item.id === group)
    const start = current < 0 ? 0 : current
    const next = (start + delta + translateGroups.length) % translateGroups.length
    chooseGroup(translateGroups[next].id)
  }

  function go(delta) {
    update({ ...progress, index: clampIndex(index + delta, deck.length) })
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

  const headerLine = sentence
    ? `Translate · Pronoun: ${pronounInfo?.label || pronoun} · Group: ${groupLabel(groupInfo) || group}`
    : 'Translate'

  return (
    <section className="panel translate-game">
      <header className="translate-head">
        <p className="translate-kicker">Practice bank · saved in this browser</p>
        <h2>Translate</h2>
        <p className="translate-meta">Pronoun: {pronounInfo?.label || pronoun}</p>
        <p className="translate-meta">Group: {groupLabel(groupInfo) || group}</p>
        {sentence ? (
          <p className="translate-meta">
            Difficulty: {sentence.stars}* <span className="translate-stars">{starsLabel(sentence.stars)}</span>
          </p>
        ) : null}
        {groupInfo ? <p className="translate-focus">{groupInfo.focus}</p> : null}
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
        <div>
          <p className="translate-label">Group</p>
          <div className="translate-group-cycle">
            <button type="button" className="slide-arrow" aria-label="Previous group" onClick={() => cycleGroup(-1)}>
              ←
            </button>
            <p className="translate-group-name">{groupLabel(groupInfo) || group}</p>
            <button type="button" className="slide-arrow" aria-label="Next group" onClick={() => cycleGroup(1)}>
              →
            </button>
          </div>
        </div>
      </div>

      <p className="translate-progress">
        Group progress: {doneCount} / {deck.length}
        {sentence ? ` · Sentence ${index + 1} of ${deck.length}` : ''}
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

          <form className="translate-form" onSubmit={submit}>
            <label htmlFor="translate-answer">Your German</label>
            <textarea
              id="translate-answer"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={checked}
              rows={3}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              lang="de"
            />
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
              <p className="hint">Type the German sentence, then check. You can skip forward without answering.</p>
            )}
          </div>
        </div>
      ) : (
        <p>This group has no sentences.</p>
      )}

      <p className="translate-clear">
        <button type="button" className="btn" onClick={clearProgress}>
          Clear progress
        </button>
      </p>
    </section>
  )
}
