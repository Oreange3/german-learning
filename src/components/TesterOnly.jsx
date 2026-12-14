import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function TesterOnly({ load }) {
  const { isTester, user } = useAuth()
  const [Page, setPage] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!isTester) {
      setPage(null)
      setFailed(false)
      return undefined
    }

    let live = true
    setFailed(false)
    setPage(null)
    load()
      .then((mod) => {
        if (live) setPage(() => mod.default)
      })
      .catch(() => {
        if (live) setFailed(true)
      })
    return () => {
      live = false
    }
  }, [isTester, load])

  if (!isTester) {
    return (
      <section className="panel">
        <h2>Goethe practice</h2>
        <p>
          {user
            ? `You are logged in as ${user.username}. This page opens only for the exam account.`
            : 'This page is closed. Log on with the exam account to open it.'}
        </p>
        <p>
          <Link className="btn btn-gold" to="/login">
            Log on
          </Link>
        </p>
      </section>
    )
  }

  if (failed) {
    return (
      <section className="panel">
        <h2>Goethe practice</h2>
        <p>The quiz page did not open.</p>
      </section>
    )
  }

  if (!Page) {
    return (
      <section className="panel">
        <p>Opening the quizzes…</p>
      </section>
    )
  }

  return <Page />
}
