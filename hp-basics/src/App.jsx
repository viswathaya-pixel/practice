import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <section className="counter-card">
        <h1>Counter App</h1>
        <div className="count-display" aria-live="polite">
          {count}
        </div>
        <div className="controls">
          <button type="button" onClick={() => setCount((current) => current - 1)}>
            Decrement
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reset
          </button>
          <button type="button" onClick={() => setCount((current) => current + 1)}>
            Increment
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
