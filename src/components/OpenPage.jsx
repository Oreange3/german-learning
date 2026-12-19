import { useEffect, useState } from 'react'

export default function OpenPage({ load }) {
  const [Page, setPage] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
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
  }, [load])

  if (failed) {
    return (
      <section className="panel">
        <h2>Course</h2>
        <p>This page did not open.</p>
      </section>
    )
  }

  if (!Page) {
    return (
      <section className="panel">
        <p>Opening the page…</p>
      </section>
    )
  }

  return <Page />
}
