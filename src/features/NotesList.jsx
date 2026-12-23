import { useState } from 'react'
import './NotesList.css'

function NotesList() {
  const [text, setText] = useState('')
  const [notes, setNotes] = useState(['Try Create a merge commit', 'Try Squash and merge'])

  const handleAdd = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setNotes((current) => [...current, trimmed])
    setText('')
  }

  const handleDelete = (targetIndex) => {
    setNotes((current) => current.filter((_, index) => index !== targetIndex))
  }

  return (
    <section className="card notes-card">
      <h2>Quick Notes</h2>
      <form className="notes-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a quick note..."
        />
        <button type="submit">Add</button>
      </form>
      <ul className="notes-list">
        {notes.map((note, index) => (
          <li key={`${note}-${index}`} className="notes-item">
            <span>{note}</span>
            <button
              type="button"
              className="notes-delete"
              onClick={() => handleDelete(index)}
              aria-label={`Delete ${note}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NotesList
