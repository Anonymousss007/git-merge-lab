import { useState } from 'react'
import './QuoteCard.css'

const TIPS = [
  'Merge commits keep the full branch topology and PR boundary intact.',
  'Squash and merge turns messy WIP commits into one clean commit on main.',
  'Rebase and merge replays your commits linearly on top of the latest main.',
  'Small, focused pull requests are easier to review and safer to merge.',
]

function QuoteCard() {
  const [index, setIndex] = useState(0)

  const handleNext = () => {
    setIndex((current) => (current + 1) % TIPS.length)
  }

  return (
    <section className="card quote-card">
      <h2>Git Tip</h2>
      <blockquote className="quote-text">{TIPS[index]}</blockquote>
      <div className="quote-footer">
        <span className="quote-counter">
          Tip {index + 1} of {TIPS.length}
        </span>
        <button type="button" className="quote-button" onClick={handleNext}>
          Next Tip
        </button>
      </div>
    </section>
  )
}

export default QuoteCard
