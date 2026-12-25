import { useEffect, useState } from 'react'

const questions = [
  { q: 'Which HTML tag creates a link?', options: ['<a>', '<link>', '<href>', '<nav>'], answer: '<a>' },
  { q: 'Which CSS property changes text colour?', options: ['font-color', 'color', 'text-style', 'foreground'], answer: 'color' },
  { q: 'Which keyword declares a constant in JavaScript?', options: ['var', 'let', 'const', 'static'], answer: 'const' },
  { q: 'Which hook adds state to a React component?', options: ['useEffect', 'useRef', 'useState', 'useMemo'], answer: 'useState' },
  { q: 'Which Git command uploads commits?', options: ['git push', 'git pull', 'git add', 'git init'], answer: 'git push' },
]
const SECONDS = 15
const button = 'w-full rounded border border-violet-300 bg-white p-3 text-left'

function loadBest() {
  try { return Number(localStorage.getItem('best')) || 0 } catch { return 0 }
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const [time, setTime] = useState(SECONDS)
  const [best, setBest] = useState(loadBest)
  const done = index === questions.length
  const current = questions[index]
  const locked = picked !== null || time === 0

  useEffect(() => {
    if (done || locked) return
    const id = setTimeout(() => setTime(time - 1), 1000)
    return () => clearTimeout(id)
  }, [time, done, locked])

  useEffect(() => {
    if (done && score > best) {
      setBest(score)
      localStorage.setItem('best', score)
    }
  }, [done, score, best])

  function choose(option) {
    setPicked(option)
    if (option === current.answer) setScore(score + 1)
  }

  function next() {
    setIndex(index + 1); setPicked(null); setTime(SECONDS)
  }

  function restart() {
    setIndex(0); setScore(0); setPicked(null); setTime(SECONDS)
  }

  return (
    <main className="mx-auto max-w-md p-4">
      <h1 className="mb-4 text-3xl font-bold">Web Dev Quiz</h1>
      {done ? (
        <>
          <p className="text-2xl">Your score: {score}/{questions.length}</p>
          <p className="my-2">Best score: {best}/{questions.length}</p>
          <button className={button} onClick={restart}>Play again</button>
        </>
      ) : (
        <>
          <p>Question {index + 1} of {questions.length} · {time}s left</p>
          <h2 className="my-3 text-xl font-semibold">{current.q}</h2>
          <ul className="space-y-2">
            {current.options.map((o) => (
              <li key={o}>
                <button className={button} disabled={locked} onClick={() => choose(o)}>
                  {o}
                  {locked && o === current.answer && ' ✓ Correct answer'}
                  {o === picked && o !== current.answer && ' ✗ Your answer'}
                </button>
              </li>
            ))}
          </ul>
          {locked && <button className="mt-4 rounded bg-violet-800 px-5 py-2 text-white" onClick={next}>{index + 1 === questions.length ? 'See score' : 'Next'}</button>}
        </>
      )}
    </main>
  )
}
