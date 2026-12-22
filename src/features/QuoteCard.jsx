const TIPS = [
  'Merge commits keep the full branch topology and PR boundary intact.',
  'Squash and merge turns messy WIP commits into one clean commit on main.',
  'Rebase and merge replays your commits linearly on top of the latest main.',
  'Small, focused pull requests are easier to review and safer to merge.',
]

function QuoteCard() {
  return (
    <section className="card quote-card">
      <h2>Git Tip</h2>
      <blockquote className="quote-text">{TIPS[0]}</blockquote>
    </section>
  )
}

export default QuoteCard
