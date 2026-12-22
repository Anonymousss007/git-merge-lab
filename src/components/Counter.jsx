import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <section className="card">
      <h2>Counter</h2>
      <p className="counter-value">{count}</p>
      <div className="counter-step">
        <label htmlFor="step-select">Step:</label>
        <select
          id="step-select"
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
        >
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>
      <div className="counter-actions">
        <button type="button" onClick={() => setCount((c) => c - step)}>
          -{step}
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button type="button" onClick={() => setCount((c) => c + step)}>
          +{step}
        </button>
      </div>
    </section>
  )
}

export default Counter
