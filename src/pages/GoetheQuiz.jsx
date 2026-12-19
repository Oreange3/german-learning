import { useEffect, useRef, useState } from 'react'
import GermanKeys, { focusCaret, insertGermanLetter } from '../components/GermanKeys.jsx'
import { countBySkill, goetheLevels, goetheQuizzes, officialPracticeUrl } from '../data/goethe/index.js'
import { clearGoetheQuiz, goetheExportQuizzes, writeGoetheQuiz } from '../lib/goetheProgress.js'
import { isTypingTarget, numberFromKey } from '../lib/numberKey.js'
import { playResult, primeAudio } from '../lib/sound.js'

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

function exportWhen(date = new Date()) {
  return date.toLocaleString()
}

function questionLine(quiz) {
  const total = quiz.total || quiz.answers.length
  const at = quiz.at || quiz.answers.length
  if (quiz.done) return `Question: finished, ${total} of ${total}`
  const prompt = quiz.prompt ? ` · ${quiz.prompt}` : ''
  return `Question: ${at} of ${total}${prompt}`
}

function goetheExportText(quizzes) {
  const blocks = []
  let answered = 0
  let closed = 0
  let correct = 0

  for (const quiz of quizzes) {
    const lines = [
      `Course: ${quiz.title} · ${quiz.audience} · ${quiz.paper}`,
      questionLine(quiz),
    ]
    quiz.answers.forEach((row, index) => {
      answered += 1
      const head = `${index + 1}. ${row.skill || 'Question'}${row.teil ? ` · ${row.teil}` : ''}`
      if (row.open) {
        lines.push(
          [
            head,
            `   ${row.prompt}`,
            `   You: ${row.yours || ''}`,
            `   Model: ${row.answer || ''}`,
            row.why ? `   Note: ${row.why}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        )
        return
      }
      closed += 1
      if (row.correct) correct += 1
      lines.push(
        [
          head,
          `   ${row.prompt}`,
          `   You: ${row.yours || ''}`,
          `   Right: ${row.answer || ''}`,
          `   Result: ${row.correct ? 'correct' : 'mistake'}`,
          row.why ? `   Note: ${row.why}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      )
    })
    blocks.push(lines.join('\n\n'))
  }

  return [
    'Goethe answers',
    `Exported: ${exportWhen()}`,
    `Answered: ${answered}`,
    `Closed questions: ${correct} of ${closed} correct`,
    `Mistakes: ${closed - correct}`,
    '',
    blocks.join('\n\n'),
    '',
  ].join('\n')
}

function exportGoethe(quizzes) {
  if (!quizzes.length) return
  downloadText(`goethe-answers-${exportStamp()}.txt`, goetheExportText(quizzes))
}

function skillLine(quiz) {
  return countBySkill(quiz)
    .map((row) => `${row.skill} ${row.n}`)
    .join(' · ')
}

function QuizList({ onStart }) {
  const saved = goetheExportQuizzes()
  return (
    <>
      <section className="panel">
        <h2>Goethe practice</h2>
        <p>
          One question at a time, grouped the way the free Goethe papers are published: Quiz 1, Quiz 2, the Modellsatz,
          and the youth papers, from A1 through C2. Listening is left out. Lesen is marked right or wrong. Schreiben
          and Sprechen show a model after you try.
        </p>
        <p className="note">
          These are original classroom questions in the shape of those papers. They are not the Goethe-Institut PDFs.
          The official sets stay on the Goethe site.
        </p>
        <p className="form-actions">
          <a className="btn" href={officialPracticeUrl} target="_blank" rel="noreferrer">
            Official free papers
          </a>
          <button type="button" className="btn" onClick={() => exportGoethe(saved)} disabled={!saved.length}>
            Export
          </button>
        </p>
      </section>
      {goetheLevels.map((level) => (
        <section className="panel" key={level}>
          <h2>{level}</h2>
          <ul className="program-grid">
            {goetheQuizzes
              .filter((quiz) => quiz.level === level)
              .map((quiz) => (
                <li className="program-card" key={quiz.id}>
                  <h3>{quiz.title}</h3>
                  <p>
                    <span className="level-pill">{quiz.audience}</span> {quiz.paper}
                  </p>
                  <p className="hint">
                    {quiz.questions.length} questions · {skillLine(quiz)}
                  </p>
                  <p>
                    <button
                      type="button"
                      className="btn btn-gold"
                      onClick={() => {
                        clearGoetheQuiz(quiz.id)
                        onStart(quiz.id)
                      }}
                    >
                      Start
                    </button>
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function QuestionCard({ item, index, total, onRecord }) {
  const [picked, setPicked] = useState(null)
  const [draft, setDraft] = useState('')
  const [revealed, setRevealed] = useState(false)
  const answerRef = useRef(null)
  const closed = item.kind !== 'open'
  const ready = closed ? picked !== null : revealed
  const last = index === total - 1

  function pick(choice) {
    if (picked !== null) return
    primeAudio()
    setPicked(choice)
    playResult(choice === item.answer)
  }

  function insertLetter(letter) {
    if (revealed) return
    const { next, caret } = insertGermanLetter(answerRef.current, draft, letter)
    setDraft(next)
    requestAnimationFrame(() => focusCaret(answerRef.current, caret))
  }

  const pickRef = useRef(pick)

  useEffect(() => {
    pickRef.current = pick
  }, [pick])

  useEffect(() => {
    if (!closed || picked !== null) return undefined
    function onKey(event) {
      if (isTypingTarget(event.target)) return
      const number = numberFromKey(event)
      if (!number || number > item.choices.length) return
      event.preventDefault()
      pickRef.current(item.choices[number - 1])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closed, item.choices, picked])

  function finish() {
    primeAudio()
    if (closed) {
      onRecord({
        id: item.id,
        open: false,
        skill: item.skill,
        teil: item.teil,
        correct: picked === item.answer,
        prompt: item.prompt,
        yours: picked,
        answer: item.answer,
        why: item.why || '',
      })
      return
    }
    onRecord({
      id: item.id,
      open: true,
      skill: item.skill,
      teil: item.teil,
      prompt: item.prompt,
      yours: draft.trim(),
      answer: item.model,
      why: item.why || '',
    })
  }

  return (
    <>
      <p className="hint">
        {item.skill} · {item.teil} · question {index + 1} of {total}
      </p>
      {item.passage ? (
        <article>
          {item.passageTitle ? <h3 lang="de">{item.passageTitle}</h3> : null}
          <pre className="exam-passage" lang="de">
            {item.passage}
          </pre>
        </article>
      ) : null}
      <p lang="de">
        <strong>{item.prompt}</strong>
      </p>
      {closed ? (
        <div className="goethe-choices" role="group" aria-label="Answers">
          {item.choices.map((choice) => {
            const right = picked !== null && choice === item.answer
            const wrong = picked !== null && choice === picked && choice !== item.answer
            const mark = [right ? 'choice-right' : '', wrong ? 'choice-wrong' : ''].filter(Boolean).join(' ')
            return (
              <button
                key={choice}
                type="button"
                className={mark ? `choice-btn ${mark}` : 'choice-btn'}
                disabled={picked !== null}
                aria-keyshortcuts={String(item.choices.indexOf(choice) + 1)}
                onClick={() => pick(choice)}
              >
                <span className="choice-num">{item.choices.indexOf(choice) + 1}</span>
                {choice}
              </button>
            )
          })}
        </div>
      ) : (
        <label className="note-field">
          Your answer
          <textarea
            ref={answerRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            lang="de"
          />
        </label>
      )}
      {!closed && !revealed ? <GermanKeys onInsert={insertLetter} fieldRef={answerRef} /> : null}
      {closed && picked !== null ? (
        <p role="status" className={picked === item.answer ? 'hint' : 'form-error'}>
          {picked === item.answer ? 'Correct.' : `The answer is: ${item.answer}`}
          {item.why ? ` ${item.why}` : ''}
        </p>
      ) : null}
      {!closed && revealed ? (
        <div>
          <h3>A model answer</h3>
          <pre className="exam-passage" lang="de">
            {item.model}
          </pre>
          {item.why ? <p className="hint">{item.why}</p> : null}
        </div>
      ) : null}
      <p className="form-actions goethe-actions">
        {!closed && !revealed ? (
          <button
            type="button"
            className="btn"
            onClick={() => {
              primeAudio()
              setRevealed(true)
            }}
          >
            Show a model answer
          </button>
        ) : null}
        <button type="button" className="btn btn-gold" disabled={!ready} onClick={finish}>
          {last ? 'Finish' : 'Next question'}
        </button>
      </p>
    </>
  )
}

function Summary({ quiz, log, onBack, onAgain }) {
  const closed = log.filter((row) => !row.open)
  const correct = closed.filter((row) => row.correct).length
  const missed = closed.filter((row) => !row.correct)
  const openCount = log.filter((row) => row.open).length

  return (
    <section className="panel">
      <p className="crumb">
        <button type="button" className="linkish" onClick={onBack}>
          All quizzes
        </button>{' '}
        » {quiz.title}
      </p>
      <h2>
        {quiz.title} · {quiz.audience}
      </h2>
      <p>
        Closed questions: {correct} of {closed.length} correct.
        {openCount ? ` Writing and speaking tasks done: ${openCount}.` : ''}
      </p>
      {missed.length ? (
        <>
          <h3>Look again</h3>
          <ul className="source-list">
            {missed.map((row) => (
              <li key={row.id}>
                <p lang="de">{row.prompt}</p>
                <p className="hint">
                  You chose: {row.yours}. Answer: {row.answer}
                  {row.why ? ` ${row.why}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </>
      ) : closed.length ? (
        <p>Every closed question was right.</p>
      ) : null}
      <p className="form-actions">
        <button
          type="button"
          className="btn"
          onClick={() =>
            exportGoethe([
              {
                ...quiz,
                answers: log,
                at: quiz.questions.length,
                total: quiz.questions.length,
                done: true,
              },
            ])
          }
        >
          Export
        </button>
        <button type="button" className="btn btn-gold" onClick={onAgain}>
          Start this quiz again
        </button>
        <button type="button" className="btn" onClick={onBack}>
          All quizzes
        </button>
      </p>
    </section>
  )
}

function Runner({ quiz, onBack }) {
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState([])
  const item = quiz.questions[index]
  const finished = log.length === quiz.questions.length

  function record(entry) {
    const next = [...log, entry]
    setLog(next)
    writeGoetheQuiz(quiz, next, {
      at: Math.min(next.length + 1, quiz.questions.length),
      total: quiz.questions.length,
      prompt: quiz.questions[next.length]?.prompt || '',
      done: next.length === quiz.questions.length,
    })
    setIndex((value) => value + 1)
  }

  if (finished) {
    return (
      <Summary
        quiz={quiz}
        log={log}
        onBack={onBack}
        onAgain={() => {
          setLog([])
          setIndex(0)
        }}
      />
    )
  }

  return (
    <section className="panel">
      <p className="crumb">
        <button type="button" className="linkish" onClick={onBack}>
          All quizzes
        </button>{' '}
        » {quiz.title} · {quiz.audience}
      </p>
      <h2>
        {quiz.title}{' '}
        <span className="muted">
          · {quiz.audience} · {quiz.paper}
        </span>
      </h2>
      <QuestionCard key={item.id} item={item} index={index} total={quiz.questions.length} onRecord={record} />
      {log.length ? (
        <p className="form-actions">
          <button
            type="button"
            className="btn"
            onClick={() =>
              exportGoethe([
                {
                  ...quiz,
                  answers: log,
                  at: index + 1,
                  total: quiz.questions.length,
                  prompt: item.prompt,
                  done: false,
                },
              ])
            }
          >
            Export
          </button>
        </p>
      ) : null}
    </section>
  )
}

export default function GoetheQuiz() {
  const [quizId, setQuizId] = useState(null)
  const quiz = goetheQuizzes.find((item) => item.id === quizId) || null

  if (!quiz) return <QuizList onStart={setQuizId} />
  return <Runner key={quiz.id} quiz={quiz} onBack={() => setQuizId(null)} />
}
