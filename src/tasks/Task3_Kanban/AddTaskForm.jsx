import { useState } from 'react'
import './AddTaskForm.css'

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAddTask(title.trim())
    setTitle('')
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a new task..."
        className="add-task-form__input"
      />
      <button type="submit" className="add-task-form__btn" disabled={!title.trim()}>
        + Add Task
      </button>
    </form>
  )
}

export default AddTaskForm
