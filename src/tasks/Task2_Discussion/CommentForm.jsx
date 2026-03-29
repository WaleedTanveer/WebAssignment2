import { useState } from 'react'
import './CommentForm.css'

function CommentForm({ onSubmit, placeholder, autoFocus, compact }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  return (
    <form className={`comment-form ${compact ? 'comment-form--compact' : ''}`} onSubmit={handleSubmit}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder || 'Write a comment...'}
        className="comment-form__input"
        rows={compact ? 2 : 3}
        autoFocus={autoFocus}
      />
      <button type="submit" className="comment-form__btn" disabled={!text.trim()}>
        {compact ? 'Reply' : 'Post Comment'}
      </button>
    </form>
  )
}

export default CommentForm
